---
name: web-security-baseline
description: Applies baseline web application security practices across frontend, APIs, authentication, secrets, CORS, XSS, CSRF, and authorization; use during implementation and security reviews.
---

# Web Security Baseline

## Principle

Treat all client-controlled input and client-declared permissions as untrusted.

## Authentication vs authorization

Authentication answers "who are you?" Authorization answers "what may you access?" Do not treat successful login as permission to access arbitrary resources.

## Authorization

Enforce resource ownership/permissions server-side. Never rely only on hidden UI buttons, route guards, or client state.

## Input

Validate and constrain external input at boundaries. Encode/sanitize according to the output context.

## XSS

Prefer framework escaping and safe DOM APIs. Avoid injecting raw HTML. If raw HTML is unavoidable, use an established sanitization strategy appropriate to the threat model.

## CORS

CORS is a browser policy, not an authentication mechanism. Configure origins deliberately; avoid broad credentialed access.

## CSRF

For cookie-authenticated state-changing operations, use an appropriate CSRF defense consistent with the application's architecture.

## Secrets

Never put API keys, database credentials, private tokens, or signing secrets in client bundles or committed source.

## Dependencies

Do not install packages solely to avoid implementing simple secure behavior. When using a security-sensitive library, verify its current usage and project compatibility.

## Logging

Avoid logging passwords, tokens, cookies, sensitive personal data, or secret-bearing URLs.

## Security review checklist

- [ ] Authorization enforced server-side.
- [ ] Input validated.
- [ ] Secrets protected.
- [ ] Raw HTML avoided/sanitized.
- [ ] CORS scoped.
- [ ] Error messages do not expose internals.
- [ ] Sensitive logs avoided.
- [ ] Dependencies are intentional.
