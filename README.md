# PostCraft

**Turn one idea into platform-ready social posts without losing your voice.**

[![Live app](https://img.shields.io/badge/live-aipostcraft.vercel.app-000000?logo=vercel)](https://aipostcraft.vercel.app)
[![Support on SupportKori](https://img.shields.io/badge/support-SupportKori-ffdd00)](https://www.supportkori.com/montasim)

PostCraft is an AI-assisted social publishing workspace for creators and small
teams. It generates several variants from one topic, scores and ranks them,
applies reusable brand rules, previews each social format, and can publish now
or schedule a post for LinkedIn, X, or a Facebook Page.

**[Try PostCraft](https://aipostcraft.vercel.app)** · [Read the privacy policy](https://aipostcraft.vercel.app/privacy)

> PostCraft is an active early-stage project. AI generation works with the
> configured provider keys; social publishing additionally depends on each
> platform's OAuth approval, scopes, account type, and API availability.

## Why PostCraft

Writing the same idea three times, checking different length constraints, and
keeping a consistent voice turns publishing into repetitive work. PostCraft
keeps that workflow in one place:

1. Enter a topic and choose the target platforms.
2. Generate multiple variants through the configured AI providers.
3. Compare engagement, clarity, and readability scores.
4. Refine the copy under saved brand guardrails and persona preferences.
5. Preview the native LinkedIn, X, or Facebook layout.
6. Publish immediately or hand the post to Inngest for scheduled delivery.

## Capabilities

- **Multi-provider generation** — uses OpenRouter, Groq, Gemini, and ZhipuAI in
  a configured fallback order, with support for rotating multiple provider
  keys.
- **Variant ranking** — combines heuristic and model-assisted scoring to rank
  generated hooks, bodies, calls to action, and hashtags.
- **Brand controls** — stores required rules, blocked language, audience, tone,
  and profile context in MongoDB-backed workspaces.
- **Social previews** — renders platform-specific previews and validates copy
  against the configured LinkedIn, X, and Facebook length targets.
- **Publishing and scheduling** — publishes through connected OAuth accounts;
  scheduled work runs through Inngest and is recorded for later inspection.
- **Content library and insights** — retains completed generations, filters the
  library, and summarizes published and scheduled activity per platform.
- **Trend discovery** — collects public topic signals, ranks candidates, and
  can run manually or on an hourly, daily, or weekly schedule.
- **Account recovery** — Better Auth supports social sign-in plus email-based
  verification and password recovery when Resend is configured.

## Architecture

```mermaid
flowchart LR
  UI[Next.js workspace] --> API[Route handlers]
  API --> Auth[Better Auth]
  API --> Domain[Domain services]
  Domain --> Mongo[(MongoDB)]
  Domain --> AI[AI provider switcher]
  Domain --> Queue[Inngest]
  Queue --> Social[LinkedIn / X / Facebook APIs]
```

The App Router owns pages and HTTP boundaries, `modules/` contains domain
services and repositories, `core/` owns infrastructure such as auth, provider
selection, logging, database access, and queues, and Redux manages shared UI
state.

## Run locally

### Requirements

- Node.js 20.19 or newer
- pnpm
- MongoDB
- At least one configured AI provider; `GEMINI_API_KEY` is currently required
  by the environment schema

```bash
git clone https://github.com/montasim/PostCraft.git
cd PostCraft
pnpm install
cp .env.example .env.local
pnpm dev
```

Open <http://localhost:3000>. `pnpm dev` starts Next.js and the local Inngest
development server together. To work only on the web application, use
`pnpm dev:next`.

Seeding default personas and guardrails is optional:

```bash
pnpm seed
```

### Configuration

Keep secrets server-side and never commit `.env.local`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGODB_URI` | Yes | Application, authentication, workspace, and publishing data |
| `GEMINI_API_KEY` | Yes | Gemini generation and scoring key; numbered variants support key rotation |
| `BETTER_AUTH_SECRET` | Yes | Better Auth signing secret; use a long random value in production |
| `APP_URL` | Yes in production | Canonical URL used by auth and metadata |
| `INNGEST_EVENT_KEY`, `INNGEST_SIGNING_KEY` | Scheduled/background work | Inngest event delivery and request verification |
| `OPENROUTER_API_KEY`, `GROQ_API_KEY`, `ZAI_API_KEY` | Optional | Additional AI providers and fallbacks |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Optional | Google OAuth login |
| `LINKEDIN_CLIENT_ID`, `LINKEDIN_CLIENT_SECRET` | LinkedIn connection | LinkedIn OAuth and publishing |
| `FACEBOOK_CLIENT_ID`, `FACEBOOK_CLIENT_SECRET` | Facebook connection | Facebook OAuth and Page publishing |
| `TWITTER_CLIENT_ID`, `TWITTER_CLIENT_SECRET` | X connection | X OAuth and publishing |
| `RESEND_API_KEY`, `EMAIL_FROM` | Email flows | Verification and password-recovery email |

Model names and safe local defaults are documented in
[`.env.example`](.env.example). Multiple AI keys may be declared with `_1`,
`_2`, and later numeric suffixes.

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Run Next.js and the Inngest development server |
| `pnpm dev:next` | Run only the Next.js development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Check TypeScript without emitting files |
| `pnpm format` | Format TypeScript and TSX files with Prettier |
| `pnpm seed` | Seed default guardrails and personas |

## Deployment

The maintained deployment runs on
[Vercel](https://aipostcraft.vercel.app). A production environment also needs
a reachable MongoDB deployment, production OAuth callback URLs, AI provider
credentials, and Inngest credentials for background generation and scheduled
publishing. Configure every social provider's callback and requested scopes in
its own developer console.

## Important limitations

- Generated copy and engagement scores are suggestions, not guarantees. Review
  factual claims and tone before publishing.
- X publishing may require paid API access or available credits. Facebook
  publishing targets the first Page returned for the connected account, not a
  personal profile.
- Scheduling depends on the deployed Inngest integration; running only the
  Next.js process does not provide durable background delivery.
- OAuth tokens and generated content are stored server-side. Use production
  secrets, HTTPS, least-privilege platform scopes, and an appropriately secured
  MongoDB deployment.
- Trend sources and third-party APIs can change or rate-limit requests.

## Project map

```text
app/                  Pages and API route handlers
components/features/ Product workflows and platform previews
core/                 AI, auth, configuration, database, queue, and logging
modules/              Domain models, repositories, validation, and services
store/                Redux store and UI preferences
scripts/              Seed and integration-check utilities
docs/                 Requirements and design references
```

## Contributing and support

Bug reports and focused improvements are welcome through
[GitHub Issues](https://github.com/montasim/PostCraft/issues). Please describe
the expected behavior, reproduction steps, and the checks you ran. Do not put
credentials, OAuth tokens, private generated content, or vulnerability details
in a public issue; contact the maintainer through the links on
[Montasim's GitHub profile](https://github.com/montasim) for sensitive reports.

If PostCraft is useful to you, optional support through
[SupportKori](https://www.supportkori.com/montasim) helps fund hosting and
continued maintenance.

## License

This repository does not currently include a license file. Copyright remains
with the author, and no open-source license should be assumed.

## Author

Built and maintained by [Mohammad Montasim Al Mamun Shuvo](https://github.com/montasim).
