#!/usr/bin/env python3
"""
Mint a short-lived App Store Connect API token.

    python3 scripts/asc-token.py <KEY_ID> <ISSUER_ID> <path-to-AuthKey.p8>

The .p8 is handed to openssl by path. Its bytes are never read into this
process and never printed — only the resulting signature is handled here.
Key ID and Issuer ID are identifiers, not secrets; the .p8 is the secret and
belongs in ~/.appstoreconnect/private_keys/, never in this repository.
"""
import base64, json, subprocess, sys, time

KEY_ID, ISSUER, KEY_PATH = sys.argv[1], sys.argv[2], sys.argv[3]

def b64u(b: bytes) -> str:
    return base64.urlsafe_b64encode(b).rstrip(b"=").decode()

now = int(time.time())
header = {"alg": "ES256", "kid": KEY_ID, "typ": "JWT"}
payload = {"iss": ISSUER, "iat": now, "exp": now + 600, "aud": "appstoreconnect-v1"}
signing_input = (
    f"{b64u(json.dumps(header, separators=(',', ':')).encode())}."
    f"{b64u(json.dumps(payload, separators=(',', ':')).encode())}"
)

der = subprocess.run(
    ["openssl", "dgst", "-sha256", "-sign", KEY_PATH],
    input=signing_input.encode(), capture_output=True, check=True,
).stdout

def unwrap(d: bytes) -> bytes:
    """ES256 wants the raw r||s pair, 32 bytes each; openssl emits DER."""
    assert d[0] == 0x30
    i = 2 if d[1] < 0x80 else 2 + (d[1] & 0x7F)
    out = b""
    for _ in range(2):
        assert d[i] == 0x02
        ln = d[i + 1]
        out += d[i + 2 : i + 2 + ln].lstrip(b"\x00").rjust(32, b"\x00")
        i += 2 + ln
    return out

print(f"{signing_input}.{b64u(unwrap(der))}")
