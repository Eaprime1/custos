#!/usr/bin/env bash
# certified_ready.sh — the "certified ready" check from docs/repo-standard.md.
# Report-only. Never writes to the target. Never prints a secret's value:
# hits show file and line number and the KIND of secret only.
#
# Usage:
#   bash tools/certified_ready.sh <path>            # a repo: manifest + workflows + secrets
#   bash tools/certified_ready.sh --content <path>  # any folder (conversation or project
#                                                   # export, Drive download): secrets only
# Exit code: 0 always (advisory), like scan_lexeme.sh. Read the summary line.
# Prima-clock 202612270936.
set -u

MODE=repo
if [ "${1:-}" = "--content" ]; then MODE=content; shift; fi
TARGET="${1:-.}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MANIFEST="${SCRIPT_DIR}/repo_standard_manifest.txt"
[ -d "$TARGET" ] || { echo "usage: certified_ready.sh [--content] <folder>" >&2; exit 2; }

MISS=0; WARN=0; SECRET=0

# --- 1. secrets (both modes) -------------------------------------------------
# kind<TAB>extended regex
PATTERNS=$'anthropic-key\tsk-ant-[A-Za-z0-9_-]{20,}
google-api-key\tAIza[0-9A-Za-z_-]{35}
github-token\t(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{36}
github-fine-grained-token\tgithub_pat_[A-Za-z0-9_]{40,}
private-key-block\t-----BEGIN ([A-Z]+ )?PRIVATE KEY-----
service-account-json\t"private_key_id"[[:space:]]*:[[:space:]]*"[0-9a-f]{20,}"
slack-webhook\thooks\\.slack\\.com/services/T[A-Z0-9]+/B[A-Z0-9]+/[A-Za-z0-9]+
openai-key\tsk-(proj-)?[A-Za-z0-9]{32,}'

echo "== secrets =="
if [ -d "$TARGET/.git" ]; then
  LIST() { git -C "$TARGET" grep -nIE "$1" 2>/dev/null; }
else
  LIST() { grep -rnIE "$1" "$TARGET" 2>/dev/null; }
fi
while IFS=$'\t' read -r KIND RX; do
  [ -z "$KIND" ] && continue
  while IFS= read -r HIT; do
    [ -z "$HIT" ] && continue
    FILE_LINE="$(printf '%s' "$HIT" | cut -d: -f1-2)"
    echo "  [SECRET] $KIND at $FILE_LINE"
    SECRET=$((SECRET+1))
  done < <(LIST "$RX")
done <<< "$PATTERNS"
[ "$SECRET" -eq 0 ] && echo "  none found by pattern (patterns are not a guarantee)"
command -v gitleaks >/dev/null 2>&1 && echo "  gitleaks is installed: run 'gitleaks detect -s $TARGET --redact' for a deeper pass"

if [ "$MODE" = content ]; then
  echo "---"; echo "Secrets: $SECRET"; exit 0
fi

# --- 2. manifest --------------------------------------------------------------
echo "== standard files =="
while IFS= read -r LINE; do
  [ -z "$LINE" ] || [ "${LINE#\#}" != "$LINE" ] && continue
  OK=0; IFS='|' read -ra ALTS <<< "$LINE"
  for A in "${ALTS[@]}"; do [ -e "$TARGET/$A" ] && OK=1; done
  if [ $OK -eq 1 ]; then echo "  [present] $LINE"; else echo "  [MISSING] $LINE"; MISS=$((MISS+1)); fi
done < "$MANIFEST"

# --- 3. workflows ---------------------------------------------------------------
echo "== workflows =="
shopt -s nullglob
WFS=("$TARGET"/.github/workflows/*.yml "$TARGET"/.github/workflows/*.yaml)
for W in "${WFS[@]}"; do
  N="${W#"$TARGET"/}"
  grep -qE '^[[:space:]]*permissions:' "$W" || { echo "  [warn] $N: no permissions block (top or job level)"; WARN=$((WARN+1)); }
  U=$(grep -E '^[[:space:]]*-?[[:space:]]*uses:[[:space:]]*[^ .][^ ]*@' "$W" | grep -vcE '@[0-9a-f]{40}')
  [ "$U" -gt 0 ] && { echo "  [warn] $N: $U action(s) not pinned to a full commit SHA"; WARN=$((WARN+1)); }
  grep -q 'pull_request_target' "$W" && { echo "  [warn] $N: uses pull_request_target (check it never checks out PR code with secrets)"; WARN=$((WARN+1)); }
  grep -nE '(echo|printf|cat).*\$\{\{[[:space:]]*secrets\.' "$W" | cut -d: -f1 | while read -r L; do echo "  [warn] $N:$L: a secret is passed to echo/printf/cat"; done
  grep -qE 'set -x|ACTIONS_STEP_DEBUG' "$W" && { echo "  [warn] $N: shell tracing on (can print secrets)"; WARN=$((WARN+1)); }
done
[ ${#WFS[@]} -eq 0 ] && echo "  no workflows"
if [ ${#WFS[@]} -gt 0 ] && [ -f "$SCRIPT_DIR/check_workflow_injection.py" ]; then
  python3 "$SCRIPT_DIR/check_workflow_injection.py" --check "$TARGET/.github/workflows" >/dev/null 2>&1 \
    || { echo "  [warn] expression injection found: run tools/check_workflow_injection.py --check $TARGET/.github/workflows"; WARN=$((WARN+1)); }
fi
SECRETS_USED=$(grep -ho 'secrets\.[A-Za-z0-9_]*' "${WFS[@]}" /dev/null 2>/dev/null | sed 's/secrets\.//' | grep -v '^GITHUB_TOKEN$' | sort -u | tr '\n' ' ')
[ -n "$SECRETS_USED" ] && echo "  secrets referenced: $SECRETS_USED"

# --- 4. branches --------------------------------------------------------------
if [ -d "$TARGET/.git" ]; then
  B=$(git -C "$TARGET" ls-remote --heads origin 2>/dev/null | wc -l)
  echo "== branches on origin: $B =="
  [ "$B" -gt 1 ] && echo "  more than main: each needs a legacy review before it goes (docs/repo-standard.md, part 4)"
fi

echo "---"
echo "Missing: $MISS   Workflow warnings: $WARN   Secrets: $SECRET"
[ $((MISS+WARN+SECRET)) -eq 0 ] && echo "CERTIFIED READY (by this check; a human still reads the PR)"
exit 0
