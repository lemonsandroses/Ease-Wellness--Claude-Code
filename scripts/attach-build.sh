#!/usr/bin/env bash
# Wait for a build to finish processing, then attach it to the App Store
# version. Lives in the repo rather than the scratchpad, which gets cleared:
# the build 17 run failed because its template had vanished mid-session.
#
#   ./scripts/attach-build.sh 17
set -uo pipefail
cd "$(dirname "$0")/.."

BUILD="${1:?usage: attach-build.sh <build-number>}"
APP=6816741153
VERSION=a75ad79c-66e6-469f-81fe-cb6b14f00a11
KEY=YXRJJ5RD87
ISSUER=3c9886fc-e0e6-4806-9c67-0869b3e73bbb
P8=~/.appstoreconnect/private_keys/AuthKey_$KEY.p8

for _ in $(seq 1 18); do
  TOKEN=$(python3 -I scripts/asc-token.py "$KEY" "$ISSUER" "$P8" 2>/dev/null)
  read -r STATE ID <<<"$(curl -s -H "Authorization: Bearer $TOKEN" \
    "https://api.appstoreconnect.apple.com/v1/builds?filter%5Bapp%5D=$APP&sort=-uploadedDate&limit=5" |
    python3 -I -c "
import sys, json
try:
    for b in json.load(sys.stdin)['data']:
        if b['attributes']['version'] == '$BUILD':
            print(b['attributes']['processingState'], b['id']); break
    else: print('ABSENT -')
except Exception: print('ERR -')")"
  echo "$(date +%H:%M:%S)  build $BUILD: $STATE"

  case "$STATE" in
    VALID)
      CODE=$(curl -s -o /tmp/attach.out -w "%{http_code}" -X PATCH \
        -H "Authorization: Bearer $TOKEN" -H "Content-Type: application/json" \
        -d "{\"data\":{\"type\":\"builds\",\"id\":\"$ID\"}}" \
        "https://api.appstoreconnect.apple.com/v1/appStoreVersions/$VERSION/relationships/build")
      echo "ATTACH HTTP $CODE"
      [ "$CODE" = "204" ] || head -c 300 /tmp/attach.out
      curl -s -H "Authorization: Bearer $TOKEN" \
        "https://api.appstoreconnect.apple.com/v1/appStoreVersions/$VERSION/build" |
        python3 -I -c "import sys,json; d=json.load(sys.stdin).get('data'); print('ATTACHED BUILD:', d['attributes']['version'] if d else 'none')"
      exit 0 ;;
    INVALID|FAILED)
      echo "PROCESSING FAILED"; exit 1 ;;
  esac
  sleep 150
done
echo "gave up waiting"; exit 1
