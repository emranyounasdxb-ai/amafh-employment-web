#!/usr/bin/env python3
"""Pull verified main commits into isolated releases. Run as the cPanel owner."""
import datetime
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import socket
import subprocess
import sys
import time
import urllib.request
import uuid

HOME = Path.home()
STATE = HOME / "amafh-deploy"
REPO = HOME / "repositories/amafh-employment-web"
APP = HOME / "amafh-portal"
REMOTE = "https://github.com/emranyounasdxb-ai/amafh-employment-web.git"
API = "https://api.github.com/repos/emranyounasdxb-ai/amafh-employment-web"
LIVE = "https://amafhemployment.ae"


def run(args, cwd=None, env=None):
    try:
        return subprocess.check_output(args, cwd=str(cwd or REPO), env=env,
                                       stderr=subprocess.STDOUT).decode().strip()
    except subprocess.CalledProcessError as error:
        (STATE / "logs/last-command.log").write_bytes(error.output)
        raise


def request_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": "AMAFH-deploy",
                                              "Accept": "application/vnd.github+json"})
    with urllib.request.urlopen(req, timeout=30) as response:
        return json.load(response)


def ci_passed(sha):
    url = API + "/actions/workflows/check.yml/runs?branch=main&event=push&per_page=20"
    return any(r["head_sha"] == sha and r["event"] == "push"
               and r["status"] == "completed" and r["conclusion"] == "success"
               for r in request_json(url)["workflow_runs"])


def install_build(sha, release):
    artifact = request_json(API + "/releases/tags/deploy-" + sha)
    asset = next(a for a in artifact["assets"] if a["name"] == "amafh-next-build.tgz")
    digest = asset.get("digest", "")
    if not re.fullmatch(r"sha256:[a-f0-9]{64}", digest):
        raise RuntimeError("Build checksum is missing")
    archive = release / "amafh-next-build.tgz"
    hasher = hashlib.sha256()
    with urllib.request.urlopen(asset["browser_download_url"], timeout=120) as response:
        with archive.open("wb") as output:
            while True:
                chunk = response.read(1024 * 1024)
                if not chunk:
                    break
                output.write(chunk)
                hasher.update(chunk)
    if hasher.hexdigest() != digest.split(":")[1]:
        raise RuntimeError("Build checksum does not match GitHub")
    run(["tar", "-xzf", str(archive), "-C", str(release)], cwd=release)


def link(target, destination):
    temporary = destination.parent / (".switch-" + uuid.uuid4().hex)
    os.symlink(str(target), str(temporary))
    os.replace(str(temporary), str(destination))


def healthy(base, sha, seconds=60):
    until = time.time() + seconds
    while time.time() < until:
        try:
            request = urllib.request.Request(base + "/api/health", headers={
                "User-Agent": "AMAFH-Health-Check/1.0"})
            with urllib.request.urlopen(request, timeout=10) as response:
                if (response.status == 200 and response.headers.get("X-AMAFH-Release") == sha
                        and json.load(response).get("status") == "ok"):
                    return True
        except Exception:
            pass
        time.sleep(2)
    return False


def deploy():
    if (STATE / "paused").exists():
        return
    if run(["git", "remote", "get-url", "origin"]) != REMOTE:
        raise RuntimeError("Unexpected source repository")
    run(["git", "fetch", "--quiet", "origin", "main"])
    sha = run(["git", "rev-parse", "refs/remotes/origin/main"])
    if not re.fullmatch(r"[a-f0-9]{40}", sha):
        raise RuntimeError("Invalid commit")
    current = STATE / "current"
    previous = current.resolve() if current.is_symlink() else None
    if previous and previous.name.startswith(sha + "-"):
        return
    poll = STATE / "ci-poll.json"
    if poll.exists():
        last = json.loads(poll.read_text())
        if last.get("sha") == sha and time.time() - last.get("time", 0) < 120:
            return
    poll.write_text(json.dumps({"sha": sha, "time": time.time()}))
    if not ci_passed(sha):
        print("Waiting for successful Portal checks: " + sha, flush=True)
        return
    release = STATE / "releases" / (sha + "-" + datetime.datetime.utcnow().strftime("%Y%m%d%H%M%S"))
    release.mkdir(parents=True, mode=0o750)
    print("Building " + sha, flush=True)
    # Git archive only contains tracked source. Private configuration stays outside it.
    archive = subprocess.Popen(["git", "archive", sha], cwd=str(REPO), stdout=subprocess.PIPE)
    extracted = subprocess.run(["tar", "-x", "-C", str(release)], stdin=archive.stdout)
    archive.stdout.close()
    if archive.wait() or extracted.returncode:
        raise RuntimeError("Source export failed")
    os.symlink(str(STATE / "production.env"), str(release / ".env"))
    env = dict(os.environ, NODE_ENV="production", NEXT_TELEMETRY_DISABLED="1")
    install_build(sha, release)
    for args in (["npm", "ci", "--include=dev", "--no-audit", "--no-fund"],
                 ["npm", "run", "db:migrate"],
                 ["npm", "run", "policies:seed"]):
        print(run(args, cwd=release, env=env), flush=True)
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    smoke_env = dict(env, PORT=str(port), HOSTNAME="127.0.0.1", AMAFH_RELEASE=sha)
    with (STATE / "logs" / ("smoke-" + sha + ".log")).open("a") as log:
        child = subprocess.Popen(["node", "app.cjs"], cwd=str(release), env=smoke_env,
                                 stdout=log, stderr=log, start_new_session=True)
        try:
            base = "http://127.0.0.1:" + str(port)
            if not healthy(base, sha, 90):
                raise RuntimeError("New release failed its database health check")
            for route in ("/", "/jobs", "/register", "/sign-in", "/policy-library"):
                with urllib.request.urlopen(base + route, timeout=30) as response:
                    if response.status != 200:
                        raise RuntimeError("Route check failed: " + route)
        finally:
            # Stop only the smoke server started by this process.
            child.terminate()
            try:
                child.wait(timeout=15)
            except subprocess.TimeoutExpired:
                child.kill()
                child.wait()
    if previous:
        link(previous, STATE / "previous")
    link(release, current)
    (APP / "tmp/restart.txt").touch()
    if (STATE / "registered").exists() and not healthy(LIVE, sha, 90):
        if previous:
            link(previous, current)
            (APP / "tmp/restart.txt").touch()
        raise RuntimeError("Live health check failed; previous release restored where available")
    (STATE / "deployed-commit").write_text(sha + "\n")
    print("Deployed " + sha, flush=True)


if __name__ == "__main__":
    os.umask(0o027)
    STATE.mkdir(mode=0o750, exist_ok=True)
    with (STATE / "deploy.lock").open("a") as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            sys.exit(0)
        try:
            deploy()
        except Exception as error:
            # Do not print subprocess output: third-party errors can contain secrets.
            print("Deployment failed: " + type(error).__name__ + ": " +
                  (str(error) if not isinstance(error, subprocess.CalledProcessError)
                   else "command failed (private release retained for diagnosis)"), flush=True)
            sys.exit(1)
