#!/usr/bin/env bash
set -em
if [[ -n "${GAMES_API_TARGET:-}" ]]; then
  exec npm run dev:client -- "$@"
fi
export PORT="${PORT:-3000}"
export GAMES_API_TARGET="http://127.0.0.1:$PORT"
npm run start:dev --prefix gmlist-api &
api=$!
npm run dev:client -- "$@" &
client=$!
trap 'kill -- -"$api" -"$client" 2>/dev/null || true' EXIT
trap 'exit 130' INT TERM
wait -n "$api" "$client"
