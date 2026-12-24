#!/bin/bash
# React #12 verify run. Every command a viewer sees, with its real output.
cd "$(dirname "$0")/react-receipt"
export NO_COLOR=1 COLORS=false
run() { echo "\$ $*"; bash -c "$*" 2>&1; echo "[exit $?]"; echo; }
echo "# React #12 verify.log — $(date -u '+%Y-%m-%d %H:%M UTC') — $(uname -s)"
run node -v
run npm -v
run "npm ls vite react react-dom react-router vitest --depth=0"
run "npm test -- --run"
run "rm -rf dist && npm run build"
run "ls dist dist/assets"
run "cat dist/index.html"
run "setsid npm run preview > /tmp/pv.log 2>&1 & sleep 3; cat /tmp/pv.log; curl -s -o /dev/null -w 'GET /menu/3 -> %{http_code}\n' localhost:4173/menu/3; kill -- -\$!"
run "(timeout 4 node tools/static-host.js > /tmp/sh.log 2>&1 &); sleep 1; cat /tmp/sh.log; curl -s -i localhost:8080/menu/3 | grep -v '^Date'; echo; curl -s -o /dev/null -w 'GET /menu.json -> %{http_code}\n' localhost:8080/menu.json; sleep 4"
run "(timeout 4 node tools/static-host.js --spa > /tmp/sh.log 2>&1 &); sleep 1; cat /tmp/sh.log; curl -s -i localhost:8080/menu/3 | head -2; curl -s -o /dev/null -w 'GET /logo.png -> %{http_code}\n' localhost:8080/logo.png; sleep 4"
run "python3 page-states.py > page-states.json && wc -l page-states.json"
echo "## Your turn answer (solution/package.json adds a check script), run on a copy of the app"
rm -rf /tmp/r12sol && cp -r . /tmp/r12sol && cp ../solution/package.json /tmp/r12sol/ && cd /tmp/r12sol && rm -rf dist
run "grep -n '\"check\"' package.json"
run "sed -i 's/toBe(13)/toBe(14)/' src/money.test.js && npm run check; s=\$?; ls dist 2>&1; exit \$s"
run "sed -i 's/toBe(14)/toBe(13)/' src/money.test.js && npm run check && ls dist"
