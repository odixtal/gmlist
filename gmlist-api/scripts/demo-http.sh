#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."

case "${1:-}" in
  400) expected=400; default_port=3300; rating=-1 ;;
  500) expected=500; default_port=3301; rating=4 ;;
  *) printf 'Использование: bash scripts/demo-http.sh 400|500\n' >&2; exit 2 ;;
esac

api_dir=$PWD
demo_port=${DEMO_PORT:-$default_port}
url="http://127.0.0.1:$demo_port/games"
if curl -s --max-time 1 --output /dev/null "$url"; then
  printf 'Порт %s уже обслуживает HTTP. Укажите свободный DEMO_PORT.\n' "$demo_port" >&2
  exit 1
fi

npm run build
demo_dir=$(mktemp -d)
server_pid=
cleanup() {
  if [[ -n "$server_pid" ]]; then
    kill "$server_pid" 2>/dev/null || true
    wait "$server_pid" 2>/dev/null || true
  fi
  rm -r -- "$demo_dir"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

(
  cd "$demo_dir"
  exec env NODE_ENV=development PORT="$demo_port" node "$api_dir/dist/main.js"
) >"$demo_dir/server.log" 2>&1 &
server_pid=$!

ready=
for ((attempt=0; attempt<50; attempt++)); do
  if ! kill -0 "$server_pid" 2>/dev/null; then
    break
  fi
  if curl -fsS --max-time 1 --output /dev/null "$url" 2>/dev/null; then
    ready=yes
    break
  fi
  sleep 0.2
done
if [[ -z "$ready" ]]; then
  printf 'Демонстрационный API не запустился на порту %s. Журнал запуска:\n' "$demo_port" >&2
  cat "$demo_dir/server.log" >&2
  exit 1
fi

if [[ "$expected" == 500 ]]; then
  node - "$demo_dir/gmlist.sqlite" <<'JS'
const Database = require('better-sqlite3');
const db = new Database(process.argv[2], { fileMustExist: true });
try {
  db.exec(`
    CREATE TRIGGER demo_reject_insert BEFORE INSERT ON game
    BEGIN
      SELECT RAISE(ABORT, 'demo write failure');
    END;
  `);
} finally {
  db.close();
}
JS
fi

curl -sS -i --max-time 5 -X POST "$url" \
  -H 'Content-Type: application/json' \
  -d "{\"name\":\"Portal\",\"rating\":$rating}" >"$demo_dir/response.txt"
cat "$demo_dir/response.txt"
printf '\n'
if ! head -n 1 "$demo_dir/response.txt" | grep -Eq "^HTTP/[^ ]+ $expected([[:space:]]|$)"; then
  printf 'Ожидался HTTP %s.\n' "$expected" >&2
  exit 1
fi
