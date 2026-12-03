#!/usr/bin/env bash
# Poll the App Store version state until App Review decides, then stop.
#
#   ./scripts/watch-review.sh
#
# Review usually takes 24-48 hours, so this checks every 30 minutes and
# exits the moment the state changes. It prints every observation, so the
# log doubles as a record of when the decision came.
set -uo pipefail
cd "$(dirname "$0")/.."

VERSION=a75ad79c-66e6-469f-81fe-cb6b14f00a11
KEY=YXRJJ5RD87
ISSUER=3c9886fc-e0e6-4806-9c67-0869b3e73bbb
P8=~/.appstoreconnect/private_keys/AuthKey_$KEY.p8
START=WAITING_FOR_REVIEW

for _ in $(seq 1 96); do   # 96 x 30min = 48 hours
  TOKEN=$(python3 -I scripts/asc-token.py "$KEY" "$ISSUER" "$P8" 2>/dev/null)
  STATE=$(curl -s -H "Authorization: Bearer $TOKEN" \
    "https://api.appstoreconnect.apple.com/v1/appStoreVersions/$VERSION" |
    python3 -I -c "
import sys, json
try: print(json.load(sys.stdin)['data']['attributes']['appStoreState'])
except Exception: print('ERR')")
  echo "$(date '+%Y-%m-%d %H:%M')  $STATE"

  case "$STATE" in
    "$START"|IN_REVIEW|ERR|PENDING_DEVELOPER_RELEASE_WAITING) ;;
    *) echo "DECISION: $STATE"; exit 0 ;;
  esac
  sleep 1800
done
echo "still $START after 48 hours"
