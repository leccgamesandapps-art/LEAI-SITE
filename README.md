# LEAI SITE

**LEAI SITE** is a real AI model platform powered by **LEXUS AI 1.0**.

- Website: https://leai-site.vercel.app
- GitHub: https://github.com/leccgamesandapps-art/LEAI-SITE
- Model: lexus-ai-1.0
- API Base: https://leai-site.vercel.app/api/v1

## Features

- User authentication (sign up / sign in) with secure password hashing
- Persistent user accounts (in-memory demo store; replace with real DB for production)
- API key generation, listing, revocation
- OpenAI-compatible Chat Completions API
- Dashboard with usage stats
- Documentation
- Dark modern UI, fully responsive

## LEXUS AI 1.0

Single model: `lexus-ai-1.0`

Requires upstream provider credentials (OpenAI-compatible).

Set in Vercel environment variables:

```
UPSTREAM_API_KEY=your_key_here
UPSTREAM_BASE_URL=https://api.x.ai/v1   # or https://api.openai.com/v1
JWT_SECRET=a-long-random-secret
```

If `UPSTREAM_API_KEY` is not set, the model status will show as configuration required.

## Database

This version uses an in-memory store for demonstration on the serverless platform.
For production persistence, connect Vercel KV, Postgres, or Neon and update `src/lib/db.ts`.

## Local Development

```bash
npm install
cp .env.example .env.local
# edit .env.local
npm run dev
```

## Deployment

Connected to Vercel via GitHub. Push to main to deploy.

## API Example

```bash
curl https://leai-site.vercel.app/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "lexus-ai-1.0",
    "messages": [{"role": "user", "content": "Hello LEXUS AI!"}]
  }'
```

Made with LEAI.
