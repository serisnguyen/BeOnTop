# Local verification report

Tested 27 December 2026 (Vietnam time) on Windows, Node.js 24.12.0, Vite 6.4.6, Microsoft Edge via Playwright. No real user profile or personal messages were used.

| Check | Result |
|---|---|
| Dependency install using npm | Passed; package-lock.json retained |
| Middleware unit tests | 3/3 passed |
| TypeScript compilation (`tsc --noEmit`) | Passed |
| Production frontend build (`vite build`) | Passed |
| Browser E2E suite | 6/6 passed |

## Browser coverage

1. Demo entry and all seven primary navigation destinations.
2. Offline message review, history, usage persistence and reload.
3. Unknown phone lookup returns no fabricated reputation.
4. Offline chat and rendered media workflow; qualitative media success response exercised using an explicitly stubbed response.
5. Mobile dashboard and senior-mode toggle.
6. Simulated call dismiss and local demo logout/reset.

## Fixes found during verification

- Corrected mismatched JSX nav closing tag and enabled a clean build.
- Bundled Tailwind locally instead of relying on the remote CDN; added a dependency lockfile.
- Replaced real-phone onboarding and pretend permission collection with a synthetic local demo.
- Corrected state persistence when logging message history and incrementing usage in the same interaction.
- Removed randomized reputation labels for unknown numbers; clarified the simulated data and non-forensic media assessment in the UI.
- Improved mobile navigation labels and wrapping of the simulation controls.

## Screenshots

Four genuine browser screenshots were captured in `docs/screenshots/`. The message screenshot uses the offline fallback; the media screenshot shows the rendered upload screen, not a model-generated classification. No real credentials or personal data are in the screenshots.

## Not yet verified

No Gemini API key was configured for the test session. The real provider, model quality, production deployment, real telephony, payment, authentication, and independent fraud/deepfake detection efficacy are not covered. The earlier family/SOS/voice variants remain separate pending scope and privacy review. Do not treat this educational prototype as a real security product.
