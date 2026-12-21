#!/usr/bin/env bash

cd "$(dirname "$0")/.."
mkdir -p backend/log

rm -f backend/tmp/pids/server.pid
(cd backend && nohup bin/rails server -b 0.0.0.0 -p 3000 > log/codespace-server.log 2>&1 &)
(cd frontend && nohup npm run dev -- --host 0.0.0.0 > ../backend/log/codespace-vite.log 2>&1 &)

if [ -n "$CODESPACE_NAME" ]; then
  gh codespace ports visibility 5173:public -c "$CODESPACE_NAME" > /dev/null 2>&1 || true
  echo "Website: https://${CODESPACE_NAME}-5173.${GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN}"
fi
