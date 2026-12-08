# LEAI SITE

**LEAI SITE** is an AI platform powered by **LEXUS AI 1.0** — your own model identity on your own inference backend.

- GitHub: https://github.com/leccgamesandapps-art/LEAI-SITE
- Model ID: `lexus-ai-1.0`
- API: OpenAI-compatible `POST /api/v1/chat/completions`

## Design principle

**No paid AI API required.**

LEXUS AI 1.0 is **not** a rename of Grok or OpenAI.  
The website is the gateway. The actual brain runs on **your** machine or GPU server (Ollama, vLLM, llama.cpp, etc.).

## Quick start — run your own model (Ollama)

### 1. Install Ollama (free)

- Windows / Mac / Linux: https://ollama.com

### 2. Pull an open-weight model

```bash
ollama pull llama3.2
# or: ollama pull qwen2.5
# or: ollama pull phi3
```

### 3. Confirm Ollama is running

```bash
curl http://127.0.0.1:11434/v1/models
```

### 4. Point LEAI SITE at Ollama

In Vercel → Project → Settings → Environment Variables:

```
JWT_SECRET=your-long-random-secret
INFERENCE_BASE_URL=https://YOUR-PUBLIC-OLLAMA-URL/v1
INFERENCE_MODEL=llama3.2
INFERENCE_API_KEY=ollama
```

**Important:** Vercel cannot reach `127.0.0.1` on your PC.  
For a public site you must expose Ollama (or vLLM) with a public URL, for example:

- A VPS with Ollama + nginx
- A tunnel (Cloudflare Tunnel, ngrok) pointing to local Ollama
- A GPU cloud instance running Ollama/vLLM

Local-only testing:

```bash
# .env.local
INFERENCE_BASE_URL=http://127.0.0.1:11434/v1
INFERENCE_MODEL=llama3.2
npm run dev
```

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `JWT_SECRET` | Yes | Session signing secret |
| `INFERENCE_BASE_URL` | Yes for AI | Your Ollama/vLLM base, e.g. `http://host:11434/v1` |
| `INFERENCE_MODEL` | Recommended | Weight name on your server (`llama3.2`, `qwen2.5`, …) |
| `INFERENCE_API_KEY` | Optional | Token if your server needs one (Ollama accepts any) |

## Features

- User sign up / sign in (hashed passwords, HTTP-only cookies)
- API key create / list / revoke
- OpenAI-compatible chat completions
- Dashboard + Playground
- LEXUS AI system prompt identity layer
- Self-hosted inference only (no paid AI vendor required)

## API example

```bash
curl https://YOUR-LEAI-SITE/api/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_LEAI_API_KEY" \
  -d '{
    "model": "lexus-ai-1.0",
    "messages": [{"role": "user", "content": "Hello LEXUS AI!"}]
  }'
```

Clients always see model id `lexus-ai-1.0`. The real weights name stays on your server.

## Database note

Current store is in-memory (fine for demos). For production persistence use Neon, Firestore, or similar and replace `src/lib/db.ts`.

## License

Your project. Model weights follow their own licenses (Llama, Qwen, etc.).
