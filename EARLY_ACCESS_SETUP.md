# Auto-Renewing Signed Early Access Lease (14 days)

ContextKey uses a short-lived **Ed25519-signed lease** (`EA1.<payload>.<signature>`) served from:

`https://contextkey.github.io/early-access.json`

- While Early Access is enabled, a free GitHub Actions cron job renews the lease every 2 days with a **14-day expiry**.
- You do **not** need to ship app updates for users to stay unlocked.
- When you disable Early Access, the Action publishes a signed `enabled: false` lease. Online clients drop back to Free (with existing data intact) within 24 hours; offline clients expire naturally within at most 14 days.

## One-time setup (2 minutes)

1. Open GitHub → `ContextKey/ContextKey.github.io` → **Settings → Secrets and variables → Actions**.
2. Under **Secrets**, create `EARLY_ACCESS_PRIVATE_KEY` and paste the single-line base64 contents of your existing `~/.contextkey-license/private.key` (the same key used for `CK1` license keys — never commit it to git!).
3. *(Optional)* Under **Variables**, create `EARLY_ACCESS_ENABLED` = `true`.
4. Go to **Actions → Renew Early Access Lease → Run workflow** to publish the first `early-access.json`.

## How to end Early Access (or pause renewals)

- **Immediate disable for everyone:** set repository variable `EARLY_ACCESS_ENABLED` to `false` and run **Renew Early Access Lease** once (it publishes a signed `enabled: false` lease).
- **Let existing leases expire naturally:** disable the workflow in GitHub Actions.

## Local testing (optional)

```bash
python3 scripts/issue_early_access.py \
  --key ~/.contextkey-license/private.key \
  --enabled true --days 14 --out early-access.json
```

Verify a generated file using your public key:

```bash
python3 scripts/issue_early_access.py \
  --verify early-access.json --pubkey <BASE64_PUBLIC_KEY>
```
