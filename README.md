# TruthShield

TruthShield is a Vietnamese-language, mobile-oriented web prototype for exploring AI-assisted scam awareness. It combines a message review workflow, a conversational assistant, a media review interface, and simulated phone and community data.

**Status:** Development prototype; not a verified fraud detector, telecom integration, forensic system, or production security service. This is the maintained version of TruthShield, formerly BeOnTop.

## Demo screenshots

Captured from the running application on Windows using Playwright / Microsoft Edge. The demo uses a synthetic profile and no real phone number or personal records. The message screenshot shows the actual offline fallback (not a Gemini response).

![TruthShield desktop dashboard](docs/screenshots/dashboard.png)

| Message review | Media review |
|---|---|
| ![Offline message warning](docs/screenshots/message-review.png) | ![Media review screen](docs/screenshots/media-review.png) |

<details>
<summary>Mobile layout</summary>

<img src="docs/screenshots/mobile-dashboard.png" width="320" alt="TruthShield mobile dashboard" />

</details>

## What is implemented

| Area | Implementation |
|---|---|
| Message review | Optional Gemini assessment; conservative keyword/uncertainty fallback |
| Chat assistant | Optional Gemini response, recent text context and local offline responses |
| Media review | Optional qualitative Gemini observations for supported image/audio/video files up to 5 MB; no real/fake verdict |
| Phone and community screens | Explicit sample data and rule-based simulations; unknown numbers return no data, not a fabricated reputation |
| Account and usage settings | Synthetic demo profile stored locally; no secure authentication or billing |

## Run locally

Prerequisites: Node.js 22 or later and npm.

```bash
npm ci
npm run dev
```

Open http://127.0.0.1:3000. Select **Bắt đầu trải nghiệm** (Start demo). No real phone number or account is required. The UI works without a key; online AI requests will be unavailable and applicable features will use an explicitly limited fallback.

For optional AI functionality, copy `.env.example` to `.env.local` and set `GEMINI_API_KEY` in that local file. Never commit it. Restart the dev server. The key is consumed only by the local Vite server middleware; it is not injected into browser code.

Use only synthetic examples or files you have permission to send to the AI provider. Do not submit passwords, OTPs, personal messages, or private recordings.

```bash
npm test
npm run typecheck
npm run build
npm run test:e2e
```

The unit tests cover local middleware validation using a fake provider. Browser tests use Microsoft Edge via Playwright and cover demo onboarding, navigation, offline message/chat, history, phone lookup, media UI with a stubbed response, and mobile settings. See [test report](docs/testing.md). The build produces a static frontend; `npm run preview` does not provide the AI backend. Do not expose the development server on the internet. A production service would need separately deployed authenticated endpoints, quotas, rate limiting, privacy controls, monitoring, and independent evaluation.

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

Browser-local state and mocked datasets remain separate from the AI call. Tailwind is bundled locally with Vite; the optional Google font falls back to system fonts. Real Gemini API calls and a deployed production service still require separate verification.

## Known limitations

- AI output and rule-based scores are not calibrated or independently validated.
- A media review does not measure PPG, CNN artifacts, phoneme alignment, or other forensic signals. Older simulated history may contain unverified labels.
- The browser does not intercept real phone calls or verify phone numbers through a live database.
- The attachment in chat transmits its name, not its content. Media review is a separate workflow.
- There is no secure production account, billing, or backend persistence.
- No explicit project license is assigned; third-party dependency terms still apply.

## Development history

This project began as an AI Studio-assisted prototype. The reviewed implementation was merged into main. Earlier variants are preserved as read-only archives: [truthshield-legacy](https://github.com/serisnguyen/truthshield-legacy) and [truthshield_demo](https://github.com/serisnguyen/truthshield_demo). See [variant comparison](docs/variant-comparison.md) for the review and remaining scope. No claims of independent authorship or measured detection performance are made.
