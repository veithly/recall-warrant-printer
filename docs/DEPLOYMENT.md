# Deployment

Recall Warrant Printer deploys as a Next.js App Router app on Cloudflare Workers through OpenNext.

## Live URL

https://recall-warrant-printer.veithly.workers.dev

## Cloudflare resources

| Binding | Resource | Purpose |
| --- | --- | --- |
| `DB` | D1 `recall-warrant-printer` | Recall cases, inventory rows, hold orders, and audit rows |
| `ARTIFACTS` | R2 `recall-warrant-artifacts` | Label PDFs and proof packets |
| `NEXT_INC_CACHE_R2_BUCKET` | R2 `recall-warrant-printer-opennext-cache` | OpenNext incremental cache |
| `ASSETS` | Workers Assets | Static Next.js assets |
| `WORKER_SELF_REFERENCE` | Worker service binding | OpenNext cache/runtime self-reference |

## Server-only secrets

Set these with Wrangler. Do not commit values.

```bash
npx wrangler secret put GEMINI_API_KEY
npx wrangler secret put GOOGLE_API_KEY
npx wrangler secret put OPENAI_API_KEY
npx wrangler secret put ELASTIC_MCP_URL
npx wrangler secret put ELASTICSEARCH_URL
npx wrangler secret put ELASTIC_API_KEY
npx wrangler secret put AGENT_SERVICE_SHARED_SECRET
```

## Non-secret vars

These are stored in `wrangler.jsonc`:

```txt
GOOGLE_CLOUD_PROJECT
GOOGLE_CLOUD_PROJECT_NUMBER
GOOGLE_CLOUD_LOCATION
OPENAI_BASE_URL
OPENAI_DEFAULT_MODEL
OPENAI_MODEL_DEFAULT
OPENAI_MODEL_REASONING
REPLAY_ENABLED
```

## Deploy

Wrangler OAuth login is enough for local deployment:

```bash
npx wrangler whoami
npm run build
npm run deploy
```

Expected deployed Worker:

```txt
https://recall-warrant-printer.veithly.workers.dev
```

## Smoke test

```bash
DEPLOYED_URL=https://recall-warrant-printer.veithly.workers.dev npx playwright test tests/deployed-smoke.spec.ts
node /Users/rick/Documents/MySkill/hackathonhunter-skill/scripts/audit_project.mjs . --phase cloudflare
```
