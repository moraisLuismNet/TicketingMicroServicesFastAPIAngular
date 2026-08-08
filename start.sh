#!/bin/bash
# Build and start Docker containers, then open the app in the browser.

FRONTEND_URL="http://localhost:4200/"

echo "Building and starting Docker containers..."
docker compose up -d --build

echo "Waiting for the frontend to be ready at $FRONTEND_URL"

if command -v curl >/dev/null 2>&1; then
  ready=0
  for i in $(seq 1 60); do
    if curl -s -o /dev/null "$FRONTEND_URL"; then
      ready=1
      break
    fi
    sleep 2
  done
  if [ "$ready" -eq 0 ]; then
    echo "Frontend did not respond in time. Check: docker compose ps"
    exit 1
  fi
else
  sleep 10
fi

echo "Opening browser at $FRONTEND_URL ..."
if command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$FRONTEND_URL"
elif command -v open >/dev/null 2>&1; then
  open "$FRONTEND_URL"
elif command -v powershell.exe >/dev/null 2>&1; then
  powershell.exe -Command "Start-Process '$FRONTEND_URL'"
elif command -v cmd.exe >/dev/null 2>&1; then
  cmd.exe /c start "" "$FRONTEND_URL"
else
  echo "Open manually: $FRONTEND_URL"
fi