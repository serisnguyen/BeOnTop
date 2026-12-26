# TruthShield

TruthShield is a Vietnamese-language, mobile-oriented web prototype for exploring AI-assisted scam awareness. It combines a message review workflow, a conversational assistant, a media review interface, and simulated phone and community data.

**Status:** Review prototype; not a verified fraud detector, telecom integration, forensic system, or production security service. The current review branch is based on BeOnTop, one of the original TruthShield variants.

## What is implemented

| Area | Implementation |
|---|---|
| Message review | Optional Gemini assessment; conservative keyword/uncertainty fallback |
| Chat assistant | Optional Gemini response, recent text context and local offline responses |
| Media review | Optional qualitative Gemini observations for supported image/audio/video files up to 5 MB; no real/fake verdict |
| Phone and community screens | UI simulations, sample data and rule-based scores; not live carrier or reputation checks |
| Account and usage settings | Browser-local prototype state; not secure authentication or billing |

## Run locally

Prerequisites: Node.js 22 or later and npm.

```bash
npm install
npm run dev
```

Open http://127.0.0.1:3000. The UI can be explored without a key; online AI requests will be unavailable and some features will use an explicitly limited fallback.

For optional AI functionality, copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` in that local file. Never commit it. Restart the dev server. The key is consumed only by the local Vite server middleware; it is not injected into browser code.

Use only synthetic examples or files you have permission to send to the AI provider. Do not submit passwords, OTPs, personal messages, or private recordings.

```bash
npm test
npm run build
```

The unit tests cover the local middleware's input validation and response handling using a fake provider. The build produces a static frontend; `npm run preview` does not provide the AI backend. Do not expose the development server on the internet. A production service would need separately deployed authenticated endpoints, quotas, rate limiting, privacy controls, monitoring, and independent evaluation.

## Project structure

```text
components/       User interface and prototype workflows
context/          Local account and application state
data/             Sample phone/community data
hooks/            React state helpers
services/         Browser-side API and rule-based helpers
server/           Local-only AI middleware
tests/            Automated middleware tests
types/            Shared TypeScript interfaces
docs/             Variant consolidation plan
App.tsx           Application shell
index.tsx         React entry point
vite.config.ts    Local development configuration
```

## Architecture

Browser (React / TypeScript) → same-origin local `/api/ai` → Gemini API (optional).

Browser-local state and mocked datasets remain separate from the AI call. The UI uses Tailwind via CDN and Google Fonts, so the visual experience depends on external resources. A fresh deployment and real AI calls require further verification.

## Known limitations

- AI output and rule-based scores are not calibrated or independently validated.
- A media review does not measure PPG, CNN artifacts, phoneme alignment, or other forensic signals. Older simulated history may contain unverified labels.
- The browser does not intercept real phone calls or verify phone numbers through a live database.
- The attachment in chat transmits its name, not its content. Media review is a separate workflow.
- There is no secure production account, billing, or backend persistence.
- No explicit project license is assigned in this branch; third-party dependency terms still apply.

## Development history

This project began as an AI Studio-assisted prototype. The current branch standardizes the code and documentation and preserves the original variants for comparison. See [variant comparison](docs/variant-comparison.md) for the consolidation plan. No claims of independent authorship or measured detection performance are made.
