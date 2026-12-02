#!/bin/bash
export PATH=/opt/alt/alt-nodejs22/root/usr/bin:$PATH
export NODE_ENV=production

echo "=== [deploy.sh] BBA Easy Notes Deploy $(date) ==="

# 1. Restart Frontend (Next.js)
FRONTEND_DIR="/home4/dreamsky/repositories/bba-notes/frontend"
if [ -d "$FRONTEND_DIR" ]; then
  echo "[deploy.sh] Touching restart.txt for frontend..."
  mkdir -p "$FRONTEND_DIR/tmp"
  touch "$FRONTEND_DIR/tmp/restart.txt"
  pkill -9 -f "lsnode.*repositories/bba-notes/frontend" || true
fi

# 2. Restart Backend (Express API)
# Check primary repo backend path first
BACKEND_DIR="/home4/dreamsky/repositories/bba-notes/backend"
if [ -d "$BACKEND_DIR" ]; then
  echo "[deploy.sh] Touching restart.txt for repo backend..."
  mkdir -p "$BACKEND_DIR/tmp"
  touch "$BACKEND_DIR/tmp/restart.txt"
fi

# Also sync & touch any standalone cPanel app roots if configured
for DIR in "/home4/dreamsky/api.bbaeasynotes.com" "/home4/dreamsky/backend" "/home4/dreamsky/api"; do
  if [ -d "$DIR" ] && [ "$(readlink -f "$DIR")" != "$(readlink -f "$BACKEND_DIR")" ]; then
    echo "[deploy.sh] Syncing backend src to $DIR..."
    if [ -d "$BACKEND_DIR/src" ]; then
      rm -rf "$DIR/src"
      cp -r "$BACKEND_DIR/src" "$DIR/src"
    fi
    if [ -f "$BACKEND_DIR/package.json" ]; then
      cp "$BACKEND_DIR/package.json" "$DIR/package.json"
    fi
    echo "[deploy.sh] Touching restart.txt for $DIR..."
    mkdir -p "$DIR/tmp"
    touch "$DIR/tmp/restart.txt"
  fi
done

# Kill any existing backend lsnode workers so LiteSpeed spawns fresh processes with new code
pkill -9 -f "lsnode.*repositories/bba-notes/backend" || true
pkill -9 -f "lsnode.*api.bbaeasynotes.com" || true
pkill -9 -f "lsnode.*backend" || true

echo "=== [deploy.sh] Deploy finished successfully $(date) ==="
