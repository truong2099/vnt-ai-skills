---
name: rest-api-integrator
description: Production REST API integration patterns covering AbortController timeouts, bounded exponential backoff retries, idempotency keys, HMAC verification, and typed error boundaries.
version: 1.0.0
tags: [backend, rest-api, nodejs, reliability, security]
---

# REST API Integrator

## When to Use

Activate this skill when integrating third-party REST APIs (OTP providers, payment webhooks, Telegram bots, SaaS backends) or designing internal JSON endpoints.

## Workflow

1. **Enforce Explicit Timeouts Everywhere**
   - Wrap every outbound `fetch` call in `AbortController` (or `AbortSignal.timeout(ms)`) so hung upstreams never stall workers or UI threads.

2. **Retry Only Safe Transient Failures**
   - Retry network errors, HTTP `429`, and `5xx` responses using capped exponential backoff with jitter (`base * 2^attempt + random`).
   - Never blindly retry non-idempotent `POST` mutations unless an `Idempotency-Key` header is supported by the upstream service.

3. **Validate Inputs & Authenticate Webhooks**
   - Validate request body schemas, string lengths, and allowed enum values before writing to disk or calling external providers.
   - For webhooks, verify HMAC signatures using constant-time comparison (`crypto.timingSafeEqual`) over the raw request body.

4. **Normalize Errors for Callers**
   - Return structured error objects (`{ ok: false, code, message }`) with accurate HTTP status codes (`400`, `401`, `429`, `502`, `504`) and never leak stack traces or internal tokens to clients.

## Verification Checklist

- [ ] Every external HTTP call has an explicit timeout and cleans up timers in `finally`.
- [ ] Retry logic distinguishes retryable (`429`/`5xx`) from terminal (`400`/`401`/`403`/`404`) errors.
- [ ] API keys and secrets are read strictly from environment variables, never hardcoded.
- [ ] Error paths degrade gracefully with clear user-facing fallback guidance.
