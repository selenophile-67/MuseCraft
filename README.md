# MuseCraft — The AI Creative Studio

**From Inspiration to Impact.**

MuseCraft is a responsive creative workspace for independent musicians, filmmakers and production studios. Turn a creative brief into titles, descriptions, hashtags and a release kit, refine the results, and preview them before publishing.

Developed by Oishee Biswas as an independent entry for The Moon Devs' Vibe Coder Intern – UI/UX Design Experience challenge. This is not an official Moon Devs product.

## Features

### Phase 1 — Core studio
- Music and film modes, optional artist, genre, release format, audience, language, keywords and instructions.
- Up to three moods, writing tone, creative direction and content strategy.
- Server-side Gemini structured generation: five titles, three descriptions, grouped hashtags and creative extras.
- Editable output, copy actions, input validation, loading/error handling, draft autosave, responsive design.
- Two clearly marked, curated examples that do not make any AI request.

### Phase 2 — Creative workflow
- Live video release preview with desktop, mobile and search-card modes; upload artwork locally.
- Four Creative Lenses and compare full regenerated variations before accepting them.
- Individual/title-group/description/hashtag regeneration; preserves other sections.
- Release Kit: copy, save, export TXT, Markdown and JSON.
- Generation history, opening and duplication, local saving.
- Content checks: character limits, unique tags, keyword coverage and basic CTA guidance.

### Phase 3 — Workspace
- Overview with real browser-local statistics and recent creations.
- Saved creations, search and filters, editing and copying.
- Light/dark/system appearance, high contrast, reduced animation, default creative settings.
- Creative extras, quick action palette and keyboard shortcuts.
- Export history, clear local records with confirmation.

## Stack

React, Vite, Tailwind CSS integration and custom CSS, Framer Motion, Lucide React, Gemini REST API, browser LocalStorage. Server: a shared Fetch API handler adapted for Cloudflare Workers (ChatGPT Sites), Vite development, and Vercel functions.

## Run locally

Requires Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open the local URL printed by Vite. On Windows, copy .env.example to .env.local manually if needed.

Set GEMINI_API_KEY privately in .env.local; optionally set GEMINI_MODEL to an available model that supports structured JSON. Default: gemini-3.8-flash. Never use a VITE_ prefix for private credentials, never commit .env.local. Check your Google AI Studio model availability and quotas before enabling a public deployment. See https://ai.google.dev/gemini-api/docs.

Without a key, curated music and film examples are available, but live generation and regeneration explicitly report that configuration is required. No demo result is presented as an actual AI response.

## Build and deployment

```bash
npm run build
node --test tests/api.test.mjs
```

- **Vercel:** Import the repository, set private GEMINI_API_KEY (and optional GEMINI_MODEL) in project environment variables, deploy. The Vercel configuration serves dist/client with /api functions. The Vercel deployment adapter is provided, but Vercel deployment itself has not been tested.
- **ChatGPT Sites:** Set GEMINI_API_KEY as a secret in the Site's environment configuration, then redeploy. The Worker build embeds the compiled client assets in dist/server/index.js.
- Source ZIP excludes credentials, generated dist, node_modules, and private hosting identity.

## API

POST /api/generate — { brief: { mode, idea, title, artist, genre, release, moods, tone, language, ... } }
POST /api/regenerate — { brief, section, existing }
GET /api/health — configuration presence only; does not validate the key or make a paid API request.

The server validates brief fields and output schema, caps text, deduplicates and validates hashtags, handles malformed responses and errors, uses a request timeout, rejects cross-origin calls and applies a best-effort per-instance in-memory request limit. Public production use should add durable abuse controls, API quota/spending limits and monitoring.

## UI/UX decisions

The studio places the creative brief, editable output and release preview side by side, so users can see the result of each choice immediately. Advanced fields are progressive disclosure; the two creative modes and lenses surface studio-specific workflows. High contrast selection states, keyboard focus, clear error messages and responsive single-column layout prioritize usability. The release preview is an illustrative simulation; it does not publish to YouTube.

## Shortcuts

Ctrl/Cmd + Enter — generate; Ctrl/Cmd + K — quick actions; Ctrl/Cmd + S — save; Ctrl/Cmd + Shift + N — new project; Escape — close dialog; ? — shortcut help.

## Verification and known limitations

- Production build and five automated tests passed, including a mocked Gemini response and missing-key/error behavior.
- Browser QA: sample music and film, selecting and editing a title and observing preview, hashtag addition, publishing simulation, release kit display, saved history/bookmarks, dark/light theme, no horizontal overflow at tested desktop width.
- Live Gemini calls require a real configured key; not verified end to end. No API billable request was made.
- Responsive breakpoints are implemented; physical mobile device testing, full accessibility audit, production load/security tests, actual artwork upload and download QA remain recommended.
- All local records are browser-scoped. Large artwork files may exceed browser quota; export work as needed.
- No real YouTube publishing, streaming, authentication or cloud data synchronization.
- The demo uses invented projects and creators for illustration.

## Source layout

src/ — App, Studio components, CSS, curated samples, storage/export utilities.
server/ — validated API handler and Vercel adapter.
api/ — Vercel function entry points.
scripts/ — Workers build packaging.
tests/ — Node test suite.

## Future scope

Durable project storage, collaboration/approval workflows, production-grade rate limiting, optional AI regeneration comparison at the individual-section level, and additional platform previews.
