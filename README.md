# fastify-prisma-template

Modular Fastify + TypeScript + Prisma (MySQL) API template using DDD and TDD. Includes security best practices, Docker, and a CI pipeline.

## Features

- Fastify with TypeScript (strict mode)
- Domain-Driven Design structure (contexts, services, repositories)
- Prisma ORM for MySQL
- Security: Helmet, CORS, Rate Limiting, JWT (RS256-ready), input validation
- Structured logging with Pino and correlation IDs
- Test-Driven Development with Jest (unit & integration tests)
- Docker & Docker Compose for development
- GitHub Actions CI (lint, build, test, security checks)
- OpenAPI docs (via Swagger) at `/docs` and `/openapi.json`

## Quick Start

1. **Clone the repo:**

   ```bash
   git clone <repo-url>
   cd fastify-prisma-template
   ```

2. **Environment Variables:**

   Copy the example and fill in values (generate RSA keys if using RS256):

   ```bash
   cp .env.example .env
   ```

   - For RS256 JWT, generate key pair:
     ```bash
     openssl genrsa -out jwtRS256.key 2048
     openssl rsa -in jwtRS256.key -pubout -out jwtRS256.key.pub
     ```
     Then set `JWT_PRIVATE_KEY="file:./jwtRS256.key"` and `JWT_PUBLIC_KEY="file:./jwtRS256.key.pub"` in `.env`.
   - Or use HS256: set `JWT_SECRET`.

3. **Start Services with Docker Compose:**

   ```bash
   docker-compose up -d
   ```
   This starts a MySQL 8 database and (optionally) the app in development mode.

4. **Run Migrations:**

   ```bash
   npx prisma migrate dev --name init
   ```

5. **Start Application (Development Mode):**

   ```bash
   npm run dev
   ```
   App will listen on `http://localhost:3000`.

6. **OpenAPI Documentation:**

   - Raw JSON: `GET http://localhost:3000/openapi.json`
   - Swagger UI: `http://localhost:3000/docs`

## Running Tests

- **Unit & Integration Tests:**
  ```bash
  npm test
  ```
  (Ensure the DB service is running from Docker Compose.)
- Tests include:
  - Health endpoint check
  - User flow: create, fetch, delete, verify 404.
  - Entity invariants.

## Code Quality & CI

- **Lint & Format:** ESLint with TypeScript rules and Prettier.
- **Pre-commit Hooks:** Husky + lint-staged to auto-fix code style.
- **CI Pipeline:** See `.github/workflows/ci.yml`:
  - Installs dependencies, builds, lints, tests.
  - Runs `npm audit` (fails on high/critical).
  - Builds Docker image and runs a security scan (Trivy).
  - Uploads coverage report.

## Security Notes

- **JWT Keys:** Rotate keys regularly. In case of key compromise, update `JWT_PRIVATE_KEY` and `JWT_PUBLIC_KEY` and invalidate old tokens.
- **Database Credentials:** Store secrets securely (e.g., use a vault or GitHub Secrets).
- **Token Revocation:** This template uses stateless JWT; implement a token revocation/refresh store for production.
- **Sentry/Monitoring:** Integrate error monitoring as needed.

## Acceptance Criteria Checklist

- [x] `npm ci` installs successfully; `npm run build` passes.
- [x] `npm run lint` passes (no errors).
- [x] `docker-compose up -d` starts MySQL; `npx prisma migrate dev` creates schema.
- [x] `npm test` runs and all tests pass.
- [x] `npm start` (or `node dist/server.js`) starts the server; `GET /health` returns `{status: 'ok'}`.
- [x] User endpoint works: create user -> retrieve user -> soft-delete -> 404 on get after delete.
- [x] CI workflow (`.github/workflows/ci.yml`) runs all steps (lint, test, build, audit, scan).
- [x] No hard-coded secrets in repo (`.env.example` only has placeholders).

Enjoy building with this template!
