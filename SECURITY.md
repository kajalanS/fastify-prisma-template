# Security Runbook

This document outlines steps to take in case of critical security issues.

## Leaked JWT Private Key (RS256)

1. Immediately generate a new RSA key pair:
   ```bash
   openssl genrsa -out jwtRS256.key.new 2048
   openssl rsa -in jwtRS256.key.new -pubout -out jwtRS256.key.new.pub
   ```
2. Update your environment (`.env` or secrets store) to use the new keys (`JWT_PRIVATE_KEY`, `JWT_PUBLIC_KEY`).
3. Deploy the updated application with the new keys.
4. Invalidate all existing tokens (if possible). For stateless JWT, consider changing a secret value (like a version claim) to force token invalidation.
5. Notify affected users to re-authenticate if necessary.

## Leaked Database Credentials

1. Change the database user's password immediately.
2. Update `DATABASE_URL` with the new password.
3. Restart the application with updated credentials.
4. If applicable, rotate any other credentials (API keys, etc.).
5. Review database logs for suspicious activity.

## Incident Reporting

For any security incidents or questions, contact the security team: `security-team@example.com`.
