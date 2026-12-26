#!/usr/bin/env bash
# Scan for unfinished markers — working-note words that signal a fragment needs attention.
# Not a linter. A listening tool.
#
# Name note [H-6, queue/future-forward/custos.md]: these are "unfinished markers".
# "Distressed lexemes" is kept for weight-carrying words, listed in
# atelier/lexemes/distressed-lexeme-list.md. This script does not scan those.
set -euo pipefail

ROOT="${1:-.}"

# Markers are the shouted words a writer leaves behind. They are matched as
# whole words, in capitals only, so ordinary prose ("unknown", "unbroken",
# "todo list") stays quiet. Words with weight, such as "replace", are not
# scanned at all: see atelier/lexemes/reserved-lexemes.md.
MARKERS=(
  "TODO"
  "FIXME"
  "BROKEN"
  "TBD"
  "UNKNOWN"
)

# Phrases are matched in any case, anywhere in a line.
PHRASES=(
  "placeholder"
  "fill this in"
  "???"
  "My Prima Terminal"
)

echo "Scanning for unfinished markers in: $ROOT"
echo ""

FOUND=0
INCLUDES=(--include="*.md" --include="*.sh" --include="*.yaml" --include="*.yml" --include="*.json")

report() {
  # report <pattern> <matches>
  if [[ -n "$2" ]]; then
    echo "  [$1]"
    printf '    %s\n' "${2//$'\n'/$'\n'    }"
    echo ""
    FOUND=1
  fi
}

for PATTERN in "${MARKERS[@]}"; do
  MATCHES=$(grep -rFnw "${INCLUDES[@]}" --exclude-dir=".git" -- "$PATTERN" "$ROOT" 2>/dev/null || true)
  report "$PATTERN" "$MATCHES"
done

for PATTERN in "${PHRASES[@]}"; do
  EXTRA_OPTS=()
  if [[ "$PATTERN" = "My Prima Terminal" ]]; then
    EXTRA_OPTS+=(--exclude="000-thee-the-door.md")
  fi
  MATCHES=$(grep -rFin "${INCLUDES[@]}" \
    ${EXTRA_OPTS[@]+"${EXTRA_OPTS[@]}"} \
    --exclude-dir=".git" \
    -- "$PATTERN" "$ROOT" \
    2>/dev/null || true)
  report "$PATTERN" "$MATCHES"
done

if [[ $FOUND -eq 0 ]]; then
  echo "No unfinished markers found."
fi

echo "---"
echo "Scan complete. Unfinished markers are invitations, not failures."
