#!/bin/sh
# Runs the type check, lint and tests when the code changed since they last passed.
# The Stop hook in .claude/settings.json calls it, so a session cannot end on failing checks.
PATH="/opt/homebrew/bin:$PATH"
cd "$(dirname "$0")/.." || exit 0

passed=.claude/checks-passed
failed=.claude/checks-failed
watched="app components lib scripts data package.json tsconfig.json eslint.config.mjs next.config.ts"

if [ -f "$passed" ] && [ -z "$(find $watched -newer "$passed" -print -quit)" ]; then
  exit 0
fi

mkdir -p .claude
if out=$(npx tsc --noEmit 2>&1 && npm run --silent lint 2>&1 && npm test 2>&1); then
  touch "$passed"
  rm -f "$failed"
  exit 0
fi

# After three failed runs in a row let the session end, so it cannot loop forever.
echo x >> "$failed"
if [ "$(wc -l < "$failed")" -ge 3 ]; then
  rm -f "$failed"
  echo "Pika na i checks still fail after three tries. Tell Nace; do not report the task as done." >&2
  exit 0
fi

echo "Pika na i checks failed (type check, lint or tests). Fix them before finishing:" >&2
echo "$out" | tail -40 >&2
exit 2
