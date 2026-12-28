#!/bin/bash
# Run before every update: same spacing and same type on every screen, on all five devices. Exit 1 when anything differs.
# tools/check.sh        gaps + title distance + flashes on tap + type (about 6 minutes)
# tools/check.sh c25a   gaps on the named screens only (seconds), while working
# The pre-push hook runs the gaps. Turn it on once per clone: git config core.hooksPath tools/hooks
cd "$(dirname "$0")/.." || exit 1; T=$(mktemp -d); r=0
curl -s -o /dev/null localhost:8765/app/ || { (setsid nohup python3 -m http.server 8765 >/dev/null 2>&1 </dev/null &); sleep 1; }
run(){ t=$1; shift; pids=(); for d in phone duoF duoO ipadL ipadP; do python3 tools/$t.py --dev=$d "$@" >$T/$t.$d 2>$T/$t.$d.err & pids+=($!); done
  for p in "${pids[@]}"; do wait $p || r=1; done; echo "== $t"; for d in phone duoF duoO ipadL ipadP; do echo "$d: $(tail -1 $T/$t.$d)"; head -n -1 $T/$t.$d | head -20; grep -hE '^[A-Za-z.]*Error' $T/$t.$d.err; done; }
case "$1" in --gaps) run gap-audit;; '') run gap-audit; run title-gap-audit; run flash-audit; echo "== font-audit"; python3 tools/font-audit.py 2>/dev/null | tail -20; [ ${PIPESTATUS[0]} = 0 ] || r=1;; *) run gap-audit "$1";; esac
[ $r = 0 ] && echo "OK: the same on every screen" || echo "NOT THE SAME: fix the above before updating"; exit $r
