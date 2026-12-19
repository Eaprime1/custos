#!/usr/bin/env bash
# Tests for tools/q_line.sh. Runs it with fixed inputs and checks the output
# and exit codes. Posts nothing: SLACK_CUSTOS_WEBHOOK is unset or fake here,
# and the fake address is refused before any network call.
#
#   bash tools/test_q_line.sh
#
# Exit 0 when every case behaves as expected, 1 when any case does not.
# Needs bash, coreutils and jq.
set -uo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
Q="$HERE/q_line.sh"
SCRATCH="$(mktemp -d)" || { echo "cannot create a scratch directory" >&2; exit 1; }
trap 'rm -rf "$SCRATCH"' EXIT
unset SLACK_CUSTOS_WEBHOOK

pass=0
fail=0

ok() { pass=$((pass + 1)); echo "ok   $1"; }
bad() {
  fail=$((fail + 1))
  echo "FAIL $1"
  if [ -n "${2:-}" ]; then printf '     %s\n' "$2"; fi
}

# expect_exit <label> <code> <args...>
expect_exit() {
  local label="$1" want="$2"
  shift 2
  bash "$Q" "$@" >/dev/null 2>&1
  local got=$?
  if [ "$got" -eq "$want" ]; then ok "$label"; else bad "$label" "exit $got, wanted $want"; fi
}

# expect_match <label> <regex> <args...>
expect_match() {
  local label="$1" re="$2"
  shift 2
  local out
  out="$(bash "$Q" "$@" 2>/dev/null)"
  if grep -qE -- "$re" <<<"$out"; then ok "$label"; else bad "$label" "no match for: $re"; fi
}

# Shape of the Q-line.
expect_match "Q-line first line" "^Q R · Update · \`[0-9]{12}\` · #0000 · custos → #custos\$" -b "hello"
expect_match "precedence and type" '^Q O · Alert · ' -p O -t Alert -b "x"
expect_match "sequence padded" ' · #0042 · ' -b "x" -n 42
expect_match "sender shown" ' · navigo_gcp-gemini → #custos$' -b "x" -s navigo_gcp-gemini
expect_match "BLUF line" '^BLUF: keys rotated$' -b "keys rotated"
expect_match "ASK default none" '^ASK: none$' -b "x"
expect_match "ASK placet" '^ASK: placet\?$' -b "x" -a "placet?"
expect_match "no REF line by default" '^ASK: ' -b "x"

# Escaping and single-line fields.
expect_match "mrkdwn escaped" '^BLUF: a &lt;b&gt; &amp; c$' -b "a <b> & c"
expect_match "newline flattened" '^BLUF: one two$' -b $'one\ntwo'

# REF and hashing.
printf 'carbonite\n' > "$SCRATCH/seal.txt"
want_sum="$(sha256sum "$SCRATCH/seal.txt" | cut -d' ' -f1)"
if (
  cd "$SCRATCH" || exit 1
  out="$(bash "$Q" -b x -r seal.txt)"
  grep -q "^REF: seal.txt · sha256:$want_sum$" <<<"$out"
); then ok "REF file gets sha256"; else bad "REF file gets sha256"; fi
expect_match "REF not a file, no hash" '^REF: PR #561$' -b x -r "PR #561"
expect_match "absolute path not hashed" '^REF: /etc/hostname$' -b x -r /etc/hostname
ln -s /etc/hostname "$SCRATCH/link.txt"
if (
  cd "$SCRATCH" || exit 1
  out="$(bash "$Q" -b x -r link.txt)"
  grep -q '^REF: link.txt$' <<<"$out"
); then ok "symlink not hashed"; else bad "symlink not hashed"; fi

# Refusals.
expect_exit "missing BLUF" 2
expect_exit "bad precedence" 2 -b x -p X
expect_exit "bad type" 2 -b x -t Notice
expect_exit "bad sequence" 2 -b x -n 4a
expect_exit "bad sender" 2 -b x -s "two words"
expect_exit "long BLUF" 2 -b "$(printf 'x%.0s' $(seq 1 281))"
expect_exit "unknown flag" 2 -b x --loud

# JSON payload.
json="$(bash "$Q" -b 'say "hi"' --json 2>/dev/null)"
if jq -e '.mrkdwn == true and (.text | test("^Q R · Update")) and (.text | test("BLUF: say \"hi\""))' <<<"$json" >/dev/null; then
  ok "JSON payload parses"
else
  bad "JSON payload parses" "$json"
fi

# Posting guards.
out="$(bash "$Q" -b x --post 2>&1)"
code=$?
if [ "$code" -eq 0 ] && grep -q "dry run, nothing posted" <<<"$out"; then
  ok "no webhook is a dry run"
else
  bad "no webhook is a dry run" "exit $code"
fi
out="$(SLACK_CUSTOS_WEBHOOK="https://example.com/hook" bash "$Q" -b x --post 2>&1)"
code=$?
if [ "$code" -eq 2 ] && ! grep -q "example.com" <<<"$out"; then
  ok "foreign webhook refused, not echoed"
else
  bad "foreign webhook refused, not echoed" "exit $code"
fi

echo
echo "$pass passed, $fail failed"
[ "$fail" -eq 0 ]

# ∰🛠️🌿-custos_test_q_line_v1
