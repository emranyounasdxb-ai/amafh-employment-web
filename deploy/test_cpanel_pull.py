import importlib.util
from pathlib import Path
import tempfile
import unittest
from unittest.mock import patch

spec = importlib.util.spec_from_file_location("pull", Path(__file__).with_name("cpanel-pull.py"))
pull = importlib.util.module_from_spec(spec)
spec.loader.exec_module(pull)
SHA = "a" * 40


class DeploymentGateTests(unittest.TestCase):
    def test_exact_push_commit_must_pass(self):
        for sha, event, status, conclusion, expected in (
            (SHA, "push", "completed", "success", True),
            ("b" * 40, "push", "completed", "success", False),
            (SHA, "pull_request", "completed", "success", False),
            (SHA, "push", "in_progress", None, False),
            (SHA, "push", "completed", "failure", False),
            (SHA, "push", "completed", "cancelled", False),
        ):
            with self.subTest(sha=sha, event=event, status=status, conclusion=conclusion):
                run = dict(head_sha=sha, event=event, status=status, conclusion=conclusion)
                with patch.object(pull, "request_json", return_value={"workflow_runs": [run]}):
                    self.assertEqual(pull.ci_passed(SHA), expected)

    def test_pending_ci_cannot_build_or_activate(self):
        with tempfile.TemporaryDirectory() as directory:
            state = Path(directory)
            with patch.object(pull, "STATE", state), \
                 patch.object(pull, "run", side_effect=[pull.REMOTE, "", SHA]) as run, \
                 patch.object(pull, "ci_passed", return_value=False), \
                 patch.object(pull, "link") as link:
                pull.deploy()
                self.assertEqual(run.call_count, 3)
                link.assert_not_called()
                self.assertFalse((state / "releases").exists())

    def test_source_remote_mismatch_stops_before_fetch(self):
        with patch.object(pull, "run", return_value="https://example.com/other.git") as run:
            with self.assertRaisesRegex(RuntimeError, "Unexpected source"):
                pull.deploy()
            self.assertEqual(run.call_count, 1)

    def test_atomic_switch_retains_previous_release(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            old, new = root / "old", root / "new"
            old.mkdir()
            new.mkdir()
            current = root / "current"
            pull.link(old, current)
            pull.link(new, current)
            self.assertEqual(current.resolve(), new)
            self.assertTrue(old.is_dir())


if __name__ == "__main__":
    unittest.main()
