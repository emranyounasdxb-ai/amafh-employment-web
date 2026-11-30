#!/bin/bash
set -euo pipefail
umask 077
export PATH=/bin:/usr/bin:/usr/local/bin
scanner="$HOME/amafh-deploy/clamav"
export LD_LIBRARY_PATH="$scanner/usr/local/lib64:$scanner/usr/local/lib"
export CVD_CERTS_DIR="$scanner/usr/local/etc/certs"
exec 9>"$scanner/supervisor.lock"
flock -n 9 || exit 0
if ! python3 - "$scanner/clamd.sock" 2>/dev/null <<'PY'
import socket, sys
with socket.socket(socket.AF_UNIX, socket.SOCK_STREAM) as client:
    client.settimeout(3)
    client.connect(sys.argv[1])
    client.sendall(b'zPING\0')
    if client.recv(100) != b'PONG\0':
        raise RuntimeError('Scanner unavailable')
PY
then
    "$scanner/usr/local/sbin/clamd" --config-file="$scanner/clamd.conf"
fi
