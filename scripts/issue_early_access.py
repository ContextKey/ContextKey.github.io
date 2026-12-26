#!/usr/bin/env python3
"""Issue or verify a signed ContextKey Early Access lease (EA1 token).

The token uses the exact same raw 32-byte Ed25519 key pair (base64-encoded)
as `macOS/Scripts/license_tool.swift`, with a dedicated domain separator so
an EA1 lease can never be confused with a CK1 license key.

Usage:
  EARLY_ACCESS_PRIVATE_KEY=<base64> python3 scripts/issue_early_access.py \
    --enabled true --days 14 --out early-access.json

  python3 scripts/issue_early_access.py \
    --key ~/.contextkey-license/private.key --enabled false --out early-access.json

  python3 scripts/issue_early_access.py --verify early-access.json --pubkey <base64>
"""

import argparse
import base64
import json
import os
import sys
import time
from pathlib import Path

DOMAIN = b"ContextKey early-access v1\n"


def b64url_encode(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).decode("ascii").rstrip("=")


def b64url_decode(text: str) -> bytes:
    pad = "=" * ((4 - len(text) % 4) % 4)
    return base64.urlsafe_b64decode(text + pad)


def load_crypto():
    try:
        from cryptography.hazmat.primitives.asymmetric.ed25519 import (
            Ed25519PrivateKey,
            Ed25519PublicKey,
        )
        return Ed25519PrivateKey, Ed25519PublicKey
    except ImportError:
        sys.stderr.write(
            "Missing dependency: install with `pip install cryptography`.\n"
        )
        sys.exit(2)


def parse_bool(value: str) -> bool:
    v = value.strip().lower()
    if v in ("1", "true", "yes", "on"):
        return True
    if v in ("0", "false", "no", "off"):
        return False
    raise argparse.ArgumentTypeError(f"Expected boolean, got: {value!r}")


def read_private_key_b64(key_file: str | None) -> str:
    env_val = os.environ.get("EARLY_ACCESS_PRIVATE_KEY", "").strip()
    if env_val:
        return env_val
    if key_file:
        return Path(key_file).expanduser().read_text(encoding="utf-8").strip()
    sys.stderr.write(
        "Provide EARLY_ACCESS_PRIVATE_KEY env var or --key <path-to-private.key>.\n"
    )
    sys.exit(1)


def issue(args: argparse.Namespace) -> None:
    Ed25519PrivateKey, _ = load_crypto()
    raw_priv = base64.b64decode(read_private_key_b64(args.key))
    if len(raw_priv) != 32:
        sys.stderr.write(f"Expected 32-byte raw Ed25519 private key, got {len(raw_priv)}.\n")
        sys.exit(1)
    priv = Ed25519PrivateKey.from_private_bytes(raw_priv)

    now = int(time.time())
    days = max(0, int(args.days))
    exp = now + days * 86400 if args.enabled else now

    message = args.message
    if message is None:
        message = (
            "Early Access is active"
            if args.enabled
            else "Early Access has ended"
        )

    payload = {
        "enabled": bool(args.enabled),
        "exp": exp,
        "iat": now,
        "message": message,
        "v": 1,
    }
    body = json.dumps(payload, separators=(",", ":"), sort_keys=True, ensure_ascii=False).encode("utf-8")
    sig = priv.sign(DOMAIN + body)
    token = f"EA1.{b64url_encode(body)}.{b64url_encode(sig)}"

    doc = {
        "token": token,
        "enabled": payload["enabled"],
        "iat": payload["iat"],
        "exp": payload["exp"],
        "message": payload["message"],
    }
    out_text = json.dumps(doc, indent=2, ensure_ascii=False) + "\n"
    if args.out == "-":
        sys.stdout.write(out_text)
    else:
        out_path = Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(out_text, encoding="utf-8")
        print(f"Wrote signed Early Access lease to {out_path} (enabled={payload['enabled']}, exp={payload['exp']})")


def verify(args: argparse.Namespace) -> None:
    _, Ed25519PublicKey = load_crypto()
    doc = json.loads(Path(args.verify).read_text(encoding="utf-8"))
    token = doc["token"].strip()
    parts = token.split(".")
    if len(parts) != 3 or parts[0] != "EA1":
        sys.stderr.write("INVALID: malformed EA1 token\n")
        sys.exit(2)
    body = b64url_decode(parts[1])
    sig = b64url_decode(parts[2])
    raw_pub = base64.b64decode(args.pubkey.strip())
    pub = Ed25519PublicKey.from_public_bytes(raw_pub)
    pub.verify(sig, DOMAIN + body)
    payload = json.loads(body.decode("utf-8"))
    print("VALID:", json.dumps(payload, ensure_ascii=False))


def main() -> None:
    parser = argparse.ArgumentParser(description="ContextKey Early Access lease tool")
    parser.add_argument("--verify", help="Verify an existing early-access.json file")
    parser.add_argument("--pubkey", help="Base64 raw Ed25519 public key (for --verify)")
    parser.add_argument("--key", help="Path to base64 raw Ed25519 private key file")
    parser.add_argument("--enabled", type=parse_bool, default=True, help="true or false")
    parser.add_argument("--days", type=int, default=14, help="Lease lifetime in days (default: 14)")
    parser.add_argument("--message", default=None, help="Optional status message")
    parser.add_argument("--out", default="early-access.json", help="Output path or '-' for stdout")
    args = parser.parse_args()

    if args.verify:
        if not args.pubkey:
            sys.stderr.write("--pubkey is required with --verify\n")
            sys.exit(1)
        verify(args)
    else:
        issue(args)


if __name__ == "__main__":
    main()
