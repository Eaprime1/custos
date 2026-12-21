#!/usr/bin/env bash
# Builds a Q-line notice for #custos in Slack mrkdwn, and optionally posts it.
#
# The Q-line is the fixed first line of every hub post, so an AI reader can
# parse a notice without reading its body. Format and reasons are in
# docs/slack-q-line.md.
#
#   bash tools/q_line.sh -p R -t Update -b "One-line point" \
#        [-s sender] [-r path/or/PR] [-a ask] [-n seq] [-d dest] [--json] [--post]
#
#   -p  precedence: Z (flash), O (immediate), P (priority), R (routine). Default R.
#   -t  message type: Alert, Update, Cancel, Ack, Error. Default Update.
#   -b  BLUF: the one-line point. Required.
#   -s  sender, a navigo name from the naming key. Default custos.
#   -r  REF: a repo path, PR or issue. A path that exists in the working tree
#       gets its SHA-256 added, so a reader can check the copy.
#   -a  ASK: none, "placet?", or a dated MUST. Default none.
#   -n  sequence number. Default 0 (the workflow passes its run number).
#   -d  destination label. Default #custos.
#   --json  print the Slack webhook payload instead of the text.
#   --post  send the payload to the webhook in $SLACK_CUSTOS_WEBHOOK. With no
#           webhook set it prints the text and says it did not post (exit 0).
#
# The webhook address is a secret. It is read from the environment only and is
# never printed. Needs bash, coreutils, and jq for --json and --post.
set -euo pipefail

prec="R"
type="Update"
bluf=""
sender="custos"
ref=""
ask="none"
seq="0"
dest="#custos"
mode="text"

die() {
  echo "q_line: $*" >&2
  exit 2
}

# one_line <value>: newlines and tabs become spaces, ends trimmed.
one_line() {
  local v="$1"
  v="${v//$'\r'/ }"
  v="${v//$'\n'/ }"
  v="${v//$'\t'/ }"
  v="${v#"${v%%[![:space:]]*}"}"
  v="${v%"${v##*[![:space:]]}"}"
  printf '%s' "$v"
}

# esc <value>: Slack mrkdwn needs &, < and > escaped, or <...> becomes a link.
esc() {
  # The replacements are double-quoted: in bash 5.2 an unquoted & in the
  # replacement, even one from a variable, stands for the matched text.
  local v="$1" amp='&amp;' lt='&lt;' gt='&gt;'
  v="${v//&/"$amp"}"
  v="${v//</"$lt"}"
  v="${v//>/"$gt"}"
  printf '%s' "$v"
}

while [ "$#" -gt 0 ]; do
  case "$1" in
    -p) prec="${2:-}"; shift 2 ;;
    -t) type="${2:-}"; shift 2 ;;
    -b) bluf="${2:-}"; shift 2 ;;
    -s) sender="${2:-}"; shift 2 ;;
    -r) ref="${2:-}"; shift 2 ;;
    -a) ask="${2:-}"; shift 2 ;;
    -n) seq="${2:-}"; shift 2 ;;
    -d) dest="${2:-}"; shift 2 ;;
    --json) mode="json"; shift ;;
    --post) mode="post"; shift ;;
    -h | --help) sed -n '2,26p' "$0"; exit 0 ;;
    *) die "unknown argument: $1" ;;
  esac
done

prec="$(one_line "$prec")"
type="$(one_line "$type")"
bluf="$(one_line "$bluf")"
sender="$(one_line "$sender")"
ref="$(one_line "$ref")"
ask="$(one_line "$ask")"
seq="$(one_line "$seq")"
dest="$(one_line "$dest")"

case "$prec" in Z | O | P | R) ;; *) die "precedence must be Z, O, P or R (got '$prec')" ;; esac
case "$type" in Alert | Update | Cancel | Ack | Error) ;; *) die "type must be Alert, Update, Cancel, Ack or Error (got '$type')" ;; esac
[ -n "$bluf" ] || die "a BLUF line is required (-b)"
[ "${#bluf}" -le 280 ] || die "BLUF is ${#bluf} characters; keep it to 280"
case "$seq" in
  "" | *[!0-9]*) die "sequence must be a whole number (got '$seq')" ;;
esac
[ "${#seq}" -le 9 ] || die "sequence must be at most 9 digits (got '$seq')"
case "$sender" in
  "" | *[!A-Za-z0-9_.-]*) die "sender must be a plain name like navigo_gemini (got '$sender')" ;;
esac
[ "${#sender}" -le 64 ] || die "sender must be at most 64 characters"
[ -n "$ask" ] || ask="none"
[ -n "$dest" ] || dest="#custos"

stamp="$(date -u '+%Y%m%d%H%M')"
seq_fmt="$(printf '%04d' "$((10#$seq))")"

ref_line=""
if [ -n "$ref" ]; then
  ref_line="REF: $(esc "$ref")"
  # Hash only a plain file inside the working tree; never follow a path out.
  if [[ "$ref" != /* && "$ref" != *..* && -f "$ref" && ! -L "$ref" ]]; then
    sum="$(sha256sum -- "$ref" | cut -d' ' -f1)"
    ref_line="$ref_line · sha256:$sum"
  fi
fi

text="Q $prec · $type · \`$stamp\` · #$seq_fmt · $(esc "$sender") → $(esc "$dest")"
text="$text"$'\n'"BLUF: $(esc "$bluf")"
[ -n "$ref_line" ] && text="$text"$'\n'"$ref_line"
text="$text"$'\n'"ASK: $(esc "$ask")"

payload() {
  command -v jq >/dev/null 2>&1 || die "jq is needed for --json and --post"
  jq -n --arg text "$text" '{text: $text, mrkdwn: true}'
}

case "$mode" in
  text) printf '%s\n' "$text" ;;
  json) payload ;;
  post)
    if [ -z "${SLACK_CUSTOS_WEBHOOK:-}" ]; then
      printf '%s\n' "$text"
      echo "q_line: no SLACK_CUSTOS_WEBHOOK set; dry run, nothing posted." >&2
      exit 0
    fi
    case "$SLACK_CUSTOS_WEBHOOK" in
      https://hooks.slack.com/*) ;;
      *) die "SLACK_CUSTOS_WEBHOOK is not a Slack incoming-webhook address; nothing posted" ;;
    esac
    printf '%s\n' "$text"
    # The address reaches curl through a config file descriptor, not argv, so
    # it never shows in the process list or the log.
    payload | curl --silent --show-error --fail --max-time 20 \
      -H 'Content-Type: application/json' --data-binary @- \
      --config <(printf 'url = "%s"\n' "$SLACK_CUSTOS_WEBHOOK") >/dev/null
    echo "q_line: posted to $dest." >&2
    ;;
esac

# ∰🛠️🌿-custos_q_line_v1
