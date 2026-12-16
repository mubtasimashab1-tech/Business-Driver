#!/usr/bin/env bash
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is not installed. Install the LTS version from https://nodejs.org and run this again."; exit 1
fi
if [ ! -d node_modules ]; then
  echo "Installing everything for the first time. This takes a few minutes..."
  npm install || { echo "Install failed. Check your internet connection."; exit 1; }
fi
( sleep 10; (command -v open >/dev/null && open http://localhost:5173) || (command -v xdg-open >/dev/null && xdg-open http://localhost:5173) ) >/dev/null 2>&1 &
npm run dev
