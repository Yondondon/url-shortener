# URL Shortener App

A simple URL Shortener application built with Fastify, TypeScript, PostgreSQL, and Prisma ORM.

## Getting Started

### Prerequisites

- Node.js (v22 or higher)
- Docker and Docker Compose
- npm or pnpm

### Steps to Run

1. **Install packages**
   ```bash
   npm i
   # or
   pnpm i
   ```

2. **Run Docker container**
   ```bash
   docker compose up -d --build
   ```

3. **Run migrations**
   ```bash
   npx prisma migrate dev
   ```

4. **Run the app**
   ```bash
   npm run dev
   # or
   pnpm run dev
   ```

The app will be available at [http://localhost:8080](http://localhost:8080)

## API Examples

### Get root endpoint
```bash
curl http://localhost:8080/
```

### Shorten a URL
```bash
curl -X POST http://localhost:8080/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'
```

Response:
```json
{
  "shortUrl": "http://localhost:8080/abc123"
}
```

### Redirect to original URL
```bash
curl -L http://localhost:8080/abc123
```

The `-L` flag follows redirects. Without it, you'll see a 301 redirect response.
