# Reality Website (`reality.neubofy.in`)

The official Next.js website for **Reality** — a 100% free, zero-backend Android focus and productivity app.

## Pages
- `/` — Simple overview of features, everyday use cases, app screenshots, BYOK Nightly AI providers, and Google Cloud setup guide.
- `/download` — Fetches and serves the latest APK from GitHub Releases.
- `/tapashya` — **Tapasya Web**, a desktop focus timer with optional Google Calendar sync (using encrypted HTTP-only session cookies) and QR code export to the Reality Android app.
- `/readme` — Renders the repository `README.md`.
- `/privacypolicy` & `/termsofservice` — Plain-language privacy policy and terms.

## Environment Variables
Create `website/.env.local` for local development (only needed if testing Google Calendar OAuth on `/tapashya`):

```env
NEXT_PUBLIC_APP_URL=http://localhost:3000
SESSION_SECRET=<at-least-32-random-characters>
GOOGLE_CLIENT_ID=<your-google-oauth-client-id>
GOOGLE_CLIENT_SECRET=<your-google-oauth-client-secret>
```

## Local Development
```bash
npm ci
npm run dev
```
