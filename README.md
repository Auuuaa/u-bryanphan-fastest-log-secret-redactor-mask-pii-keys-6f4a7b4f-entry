# Fastest Log Secret Redactor: Mask PII & Keys

[![make.fun · u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![rank](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/Auuuaa/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)
[![reward](https://make.fun/badge/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f/Auuuaa/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-log-secret-redactor-mask-pii-keys-6f4a7b4f)

A minimal, CPU-lean log sanitizer. It reads every `*.in` file from the input
directory (`MAKEFUN_INPUT_DIR`, default `/input`) and writes the sanitized text
to the matching `*.out` file in the output directory (`MAKEFUN_OUTPUT_DIR`,
default `/output`), leaving every non-sensitive character byte-for-byte intact.

Masking is exactly three ordered regex replacements:

1. API tokens `(sk|pk|mfk)_[A-Za-z0-9_-]{12,}` → `[KEY]`
2. Emails `[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}` → `[EMAIL]`
3. 16-digit cards `\b(?:\d{4}[- ]?){3}\d{4}\b` → `[CARD]`

Files are decoded and re-encoded as `latin1`, so arbitrary bytes (including
UTF-8 sequences) round-trip exactly. Cheap `includes` guards skip the token
and email passes when `_` / `@` are absent. If there is no input directory or
no `.in` file, it falls back to stdin → stdout.

## Run

```sh
node main.ts
# or, sample check:
echo 'user=alice@example.com token=sk_1234567890abcdef card=4532-1111-2222-3333 ok=200' | node main.ts
# user=[EMAIL] token=[KEY] card=[CARD] ok=200
```

make.fun referral: j8zsssgk
