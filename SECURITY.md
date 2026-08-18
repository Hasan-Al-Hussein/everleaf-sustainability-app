# Security policy

## Project status

Everleaf is a portfolio prototype based on the 2025 contest build. It has not been reviewed or operated as a production service.

## Reporting a vulnerability

Please report suspected vulnerabilities privately through GitHub's security advisory flow for this repository. Do not open a public issue containing credentials, exploit details, or personal data.

## Secrets and user data

- Keep `OPENAI_API_KEY` on the server only.
- Never commit `.env` files, access tokens, user photographs, or production records.
- Set `ALLOWED_ORIGINS` for any deployed chat service.
- Treat submitted photographs as personal data and define consent, retention, and deletion rules before production use.

## Dependency posture

This repository preserves Expo SDK 54 compatibility for the original prototype. The lockfile has been rebuilt against the public npm registry and the Expo dependency check passes. Some transitive Expo and Metro advisories reported by current npm tooling require a breaking Expo SDK migration. Complete that migration and a fresh security review before a production deployment.
