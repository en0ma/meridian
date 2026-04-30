# Meridian Electronics MCP Customer Support Chatbot

Production-oriented assessment prototype built from the working LexScan Vercel/FastAPI/Clerk pattern.

## What it includes

- Next.js frontend using the Pages Router
- Clerk authentication and protected `/chat` route
- FastAPI backend deployed as a single Vercel Python function at `api/index.py`
- Vercel rewrite pattern for reliable `/api/*` routing
- OpenAI SDK with `gpt-4o-mini` by default
- MCP Streamable HTTP integration for Meridian's MCP server
- Dynamic MCP tool discovery
- Conversion of MCP tools into OpenAI function/tool schemas
- Tool allowlisting
- Pydantic request validation
- Basic prompt-injection guardrails
- Retry wrapper for MCP calls
- Health, metrics, and tools/debug endpoints

## Project structure

```txt
.
├── api/index.py          # FastAPI backend, routed from /api/*
├── pages/index.tsx       # Public landing page
├── pages/chat.tsx        # Clerk-protected chat UI
├── pages/_app.tsx        # ClerkProvider
├── middleware.ts         # Protects all routes except /
├── requirements.txt      # Python deps
├── package.json          # Next.js deps
└── vercel.json           # /api rewrite to api/index.py
```

## Environment variables

Create `.env.local` for local Next/Clerk variables and Vercel-style dev.

```bash
cp .env.example .env.local
```

Fill in:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=...
CLERK_SECRET_KEY=...
CLERK_JWKS_URL=...
OPENAI_API_KEY=...
OPENAI_MODEL=gpt-4o-mini
MCP_SERVER_URL=https://order-mcp-74afyau24q-uc.a.run.app/mcp
MAX_TOOL_ROUNDS=3
```

## Install locally

### JavaScript dependencies

```bash
npm install
```

### Python dependencies with uv

```bash
uv venv
source .venv/bin/activate
uv pip install -r requirements.txt
```

Windows PowerShell:

```powershell
uv venv
.venv\Scripts\activate
uv pip install -r requirements.txt
```

## Run locally

Use Vercel dev because this app depends on Vercel's Python serverless routing.

```bash
npm i -g vercel
vercel dev
```

Open:

```txt
http://localhost:3000
```

Health check:

```txt
http://localhost:3000/api/health
```

The chatbot UI is at:

```txt
http://localhost:3000/chat
```

`/chat`, `/api/chat`, `/api/tools`, and `/api/metrics` are protected by Clerk.

## Deploy to Vercel

1. Push the repo to GitHub.
2. Import the repo in Vercel.
3. Add all environment variables from `.env.example`.
4. Deploy.

Vercel uses `vercel.json` to route all `/api/*` requests to the single Python function:

```json
{
  "rewrites": [
    {
      "source": "/api/(.*)",
      "destination": "/api/index.py"
    }
  ]
}
```

## Video 2 talking points

- I preserved a proven Vercel + FastAPI + Clerk architecture rather than fighting serverless routing.
- Clerk protects both the frontend chat page and backend API requests.
- Backend validates payloads with Pydantic and verifies authentication with Clerk.
- The backend discovers MCP tools dynamically and converts them into OpenAI tool schemas.
- Tool calls are allowlisted and retried to improve resilience.
- The app fails softly if MCP discovery has a transient issue, so the demo remains explainable.

## Production follow-ups

- Add persistent conversation storage.
- Add structured domain schemas once real MCP tool shapes are known.
- Add richer audit logging for tool calls.
- Add customer identity mapping if this becomes external customer-facing rather than internal support-assistant-facing.
