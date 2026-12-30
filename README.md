<div align="center">

# ✦ MuseCraft — The AI Creative Studio

### **From Inspiration to Impact.**

*A creative workspace that transforms an idea into a thoughtfully crafted, release-ready content kit.*

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Gemini](https://img.shields.io/badge/Google_Gemini-AI-8E75B2?logo=googlegemini&logoColor=white)](https://ai.google.dev/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)](https://musecraft-swart.vercel.app/)

**[Explore the Live Application](https://musecraft-swart.vercel.app/) · [View Source Code](https://github.com/selenophile-67/MuseCraft)**

</div>

---

## 📖 About MuseCraft

MuseCraft is a responsive, AI-assisted creative studio designed for **independent musicians, filmmakers, content creators and production teams**. It helps creators turn a raw creative idea into titles, descriptions, hashtags, promotional captions and a complete release kit — all within a single, thoughtfully designed workspace.

Rather than replacing a creator's judgment, MuseCraft provides a space to explore different creative perspectives, edit suggestions, compare alternatives and visualize how a release might look before publishing.

This project was developed by **Oishee Biswas** as an independent submission for **The Moon Devs' Vibe Coder Intern — UI/UX Design Experience challenge**. It is not an official product of The Moon Devs.

## 🎯 Problem Statement

Creative professionals often spend considerable time planning how to introduce their work to an audience. Writing compelling titles, developing descriptions, selecting relevant hashtags and preparing promotional materials can interrupt the creative process, especially when those tasks are spread across multiple tools.

MuseCraft brings that workflow together by offering:

- A structured creative brief tailored to music and film.
- AI-assisted content suggestions with human-editable results.
- A release preview that helps creators assess their choices.
- A reusable creative workspace for organizing and exporting their work.

## ✨ Features

### Phase 1 — Core Creative Studio

| Feature | Description |
|---|---|
| 🎵 Music Mode | Prepare content for singles, albums, EPs, music videos, instrumental releases, performances and soundtracks. |
| 🎬 Film Mode | Create promotional material for short films, features, documentaries, trailers, teasers, animations and web series. |
| 📝 Creative Brief | Enter a project name, creative idea, genre, release type, language, tone and up to three moods. |
| 🎛️ Advanced Controls | Specify the creator, target audience, keywords, content strategy, creative direction and additional instructions. |
| 🤖 AI Content Generation | Generate a structured release package using the Google Gemini API when the service is available. |
| ✏️ Editable Results | Review, select, refine, copy and bookmark generated content rather than accepting it unchanged. |
| 💾 Draft Autosave | Preserve the current creative brief and workspace in browser-local storage. |
| 🧪 Demo Mode | Explore clearly labeled, curated music and film examples without requiring an API key. |

### Phase 2 — Advanced Creative Workflow

#### Creative Lenses

MuseCraft offers four creative perspectives to shape the direction of a release.

| Creative Lens | Focus |
|---|---|
| **The Director** | Cinematic atmosphere, storytelling and emotional depth. |
| **The Marketer** | Discoverability, clarity and audience engagement. |
| **The Artist** | Originality, expressive language and creative identity. |
| **The Minimalist** | Concise, refined and focused communication. |

Apply a different lens to regenerate a full release package and compare the previous draft with the new version before accepting it. Live regeneration requires a functioning Gemini connection.

#### Live Release Preview

Visualize the selected title, description, hashtags and artwork in an illustrative video-release layout.

- Desktop preview
- Mobile preview
- Search-card preview
- Local artwork upload and drag-and-drop support
- PNG, JPG and WebP artwork up to 3 MB
- Expandable descriptions and hashtag previews

The preview is a simulation; MuseCraft does not publish videos or connect to YouTube.

#### Smart Refinement

- Regenerate individual titles or all five title variations.
- Regenerate a specific description or the hashtag set.
- Keep other content sections intact during targeted regeneration.
- Add or remove hashtags manually.
- Restore the original generated content.
- Compare full regenerated versions before accepting them.
- Check title length, description length, hashtag uniqueness, keyword coverage and basic call-to-action guidance.

These content checks are editorial aids, not guarantees of search ranking or audience reach.

#### Release Kit

Combine selected content into a reusable release package. Copy the complete kit, save it to the workspace, or export it in **TXT, Markdown or JSON** format.

### Phase 3 — Personalized Creative Workspace

- **Overview Dashboard:** Browser-local workspace statistics and recent creations.
- **Generation History:** Reopen, search, filter, sort, duplicate and delete saved projects.
- **Saved Creations:** Bookmark titles, descriptions, hashtags and complete release kits, with editing and copying.
- **Personalized Settings:** Dark, light and system themes; default language, tone, mode and creative lens.
- **Accessibility Options:** High-contrast mode, reduced-animation preference, labeled controls and keyboard navigation.
- **Quick Actions:** A searchable command palette for frequent workspace tasks.
- **Data Management:** Export project history and clear local records with confirmation.

---

## 🪄 What MuseCraft Generates

| Content | Output |
|---|---|
| **Titles** | Five distinct creative variations: cinematic, discoverability-focused, artistic, minimalist and audience-focused. |
| **Descriptions** | Short, standard and storytelling descriptions. |
| **Hashtags** | Relevant tags grouped by core topic, genre, discovery and mood. |
| **Creative Extras** | Instagram caption, teaser caption, thumbnail text suggestions, tagline, search keywords and pinned comment. |
| **Complete Release Kit** | Selected title, description, hashtags, creative extras and the project context. |

MuseCraft generates **written promotional content**, not audio, music, films or finished video files.

## 🔄 How It Works

```mermaid
flowchart TD
    A[Choose Music or Film] --> B[Complete Creative Brief]
    B --> C[Choose Creative Lens]
    C --> D[Generate Content]
    D --> E[Review and Refine Results]
    E --> F[Preview Release]
    F --> G[Save or Export Release Kit]
    H[Curated Demo Mode] --> E
```

1. Open the [live application](https://musecraft-swart.vercel.app/).
2. Select **Music** or **Film** and describe your creative idea.
3. Personalize the brief using moods, tone, genre, language and creative controls.
4. Select **Generate content** to request a release package from Gemini.
5. Review titles, descriptions, hashtags and creative extras.
6. Edit or refine the results, and preview the release.
7. Save the creation or export your complete release kit.

**Want to explore without AI?** Select **Try a demo** and switch between Music and Film to view curated examples. Demo content is explicitly labeled and does not make a Gemini API request.

---

## 🎨 UI/UX Design Approach

MuseCraft is built around a **brief → content → preview** workflow, reducing the need to navigate between disconnected screens.

| Design Principle | Implementation |
|---|---|
| **Clear Visual Hierarchy** | A focused creative studio with distinct input, results and preview panels. |
| **Progressive Disclosure** | Advanced controls remain collapsed until the user needs them. |
| **Creative Control** | Editable output, creative lenses, selection states and before/after comparisons. |
| **Immediate Feedback** | Loading states, clear error messages, validation, character counts and live previews. |
| **Responsive Layout** | Multi-panel desktop experience that adapts to smaller screens. |
| **Personalization** | Theme preferences, saved projects and default creative settings. |
| **Accessibility-minded Design** | Labeled inputs, keyboard shortcuts, focus states, high contrast and reduced animation. |
| **Transparent AI Experience** | Demo, AI-generated and mixed drafts are distinguished; failed requests preserve the user's draft. |

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, JavaScript (ES modules), HTML5 |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS 4 integration and custom CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Backend | JavaScript, Fetch API, Vercel Serverless Functions |
| AI Integration | Google Gemini REST API with structured JSON responses |
| Local Persistence | Browser LocalStorage |
| Hosting | Vercel |
| Testing | Node.js built-in test runner |

The shared API handler also supports local Vite middleware and a Cloudflare Worker build target.

## 🏗️ Application Architecture

```mermaid
flowchart LR
    U[Creator] --> UI[React Creative Studio]
    UI --> LS[(Browser LocalStorage)]
    UI --> API[Server-side API Handler]
    API --> V[Validate Brief]
    V --> AI[Google Gemini REST API]
    AI --> R[Validate Structured Response]
    R --> UI
    UI --> K[Release Preview and Export]
```

The Gemini API key is stored on the server, never embedded in the client-side application. The server validates incoming briefs, requests structured responses and checks the returned data before presenting results to the creator.

---

## 🚀 Installation and Local Development

### Prerequisites

- Node.js 20 or later
- npm
- Git
- A Google Gemini API key for live AI features (optional for demo mode)

### 1. Clone the repository

```bash
git clone https://github.com/selenophile-67/MuseCraft.git
cd MuseCraft
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

Copy the example environment file:

```bash
cp .env.example .env.local
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Obtain an API key from [Google AI Studio](https://aistudio.google.com/apikey), then update your private `.env.local` file:

```env
GEMINI_API_KEY=your_google_gemini_api_key
GEMINI_MODEL=your_supported_gemini_model_id
```

| Variable | Purpose | Required? |
|---|---|---|
| `GEMINI_API_KEY` | Secret used to authenticate requests to the Gemini API. | Yes, for live generation |
| `GEMINI_MODEL` | Gemini model ID supporting structured JSON output. | Optional |

The source code defaults to `gemini-3.8-flash`, which is also present in `.env.example`. Replace it with an available model supported by your Google AI Studio project if necessary. The last production deployment was configured with `gemini-helium`.

**Important:** Never commit your API key or `.env.local` to GitHub. Do not add a `VITE_` prefix to a secret environment variable. Check your project's model availability, quota and billing settings before enabling public AI requests.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL shown in the terminal.

### 5. Build and preview the project

```bash
npm run build
npm run preview
```

### 6. Run automated tests

```bash
node --test tests/api.test.mjs
```

---

## ☁️ Vercel Deployment

MuseCraft is already deployed at:

**https://musecraft-swart.vercel.app/**

To deploy your own instance:

1. Sign in to [Vercel](https://vercel.com/) and import this GitHub repository.
2. Use the build settings provided in `vercel.json`.
3. Add the environment variables `GEMINI_API_KEY` and, optionally, `GEMINI_MODEL` in the project settings.
4. Keep the API key private and configure the desired Production and Preview environments.
5. Deploy the project.
6. Redeploy after making environment variable changes so that the updated values are applied.

| Build Setting | Value |
|---|---|
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist/client` |
| Install command | Default package-manager installation |

The Vercel functions in `api/` handle server-side Gemini requests.

## 🔌 API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Indicates whether a Gemini key is configured. |
| POST | `/api/generate` | Generates a complete release package from a creative brief. |
| POST | `/api/regenerate` | Generates alternative content using the current brief, section and previous output. |

The health endpoint reports the presence of configuration only. It does not verify the API key, provider availability or successful generation.

### Security and Error Handling

- Server-side credential handling.
- Request and response validation.
- Structured JSON response parsing and hashtag deduplication.
- Request-size limits and best-effort per-instance rate limiting.
- Cross-origin request checks.
- Timeout and upstream API error handling.
- Draft preservation when generation fails.

The in-memory rate limiter is not a production-wide abuse prevention mechanism. Public deployments should use durable rate limits, provider quota controls and monitoring.

## 📂 Project Structure

```text
MuseCraft/
├── api/
│   ├── generate.js          # Generation endpoint
│   ├── health.js            # Configuration health endpoint
│   └── regenerate.js        # Regeneration endpoint
├── public/
│   └── favicon.svg
├── scripts/
│   └── build-worker.mjs     # Worker build packaging
├── server/
│   ├── api.mjs              # Shared API handler and validation
│   └── vercel.mjs           # Vercel function adapter
├── src/
│   ├── App.jsx              # App shell and workspace workflows
│   ├── Studio.jsx           # Creative studio and preview components
│   ├── data.js              # Samples, storage and export utilities
│   ├── main.jsx             # React entry point
│   └── styles.css           # Responsive styling and themes
├── tests/
│   └── api.test.mjs         # Automated API and data tests
├── .env.example             # Environment variable template
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vercel.json              # Hosting configuration
├── vite.config.js
└── README.md
```

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl / Cmd + Enter` | Generate content |
| `Ctrl / Cmd + K` | Open quick actions |
| `Ctrl / Cmd + S` | Save the current creation |
| `Ctrl / Cmd + Shift + N` | Start a new creation |
| `Esc` | Close dialog |
| `?` | View keyboard shortcuts |

## 🧪 Testing & Current Status

The five automated tests in the supplied repository snapshot passed, covering:

- Music and film brief normalization.
- Structured output validation.
- Demo release-kit content and labeling.
- Health endpoint and missing-key handling.
- Mocked Gemini responses and malformed output handling.

| Area | Status |
|---|---|
| Production deployment | Deployed on Vercel |
| Sample content | Curated music and film demo mode available |
| Automated tests | 5 of 5 passing |
| Live AI generation | Last live test returned upstream HTTP 503 |

**Latest verified deployment note (30 December 2026):** The production site was redeployed with the Gemini Helium model setting. The latest generation request reached the Gemini API but returned HTTP 503 (service unavailable). Successful live generation has not yet been verified. The demo mode remains available for evaluating the UI/UX and creative workflow without depending on live AI.

## 📌 Known Limitations

- Live generation and regeneration require a configured key, a supported model, available Gemini service and sufficient quota.
- Projects, preferences and saved content are browser-local; there is no user authentication, database or cloud synchronization.
- Browser storage limits may affect large artwork uploads and long project histories.
- The release preview is illustrative; there is no direct publishing integration.
- Full mobile-device, accessibility, security and production load testing remain future validation tasks.

## 🔮 Future Enhancements

- Cloud project storage and cross-device synchronization.
- User accounts and collaborative creative workspaces.
- Shared review and approval workflows.
- Additional social platform previews and platform-specific release kits.
- Individual-section comparison and enhanced version history.
- More robust API retries, model availability handling and durable rate limiting.
- Expanded accessibility and responsiveness testing.

## 👩‍💻 Developer

**Oishee Biswas**  
Computer Science undergraduate · UI/UX & Web Development enthusiast

[GitHub](https://github.com/selenophile-67) · [MuseCraft Live](https://musecraft-swart.vercel.app/) · [MuseCraft Repository](https://github.com/selenophile-67/MuseCraft)

MuseCraft was created as an independent internship challenge project with a focus on user experience, purposeful interaction design, organized code and AI-assisted creativity.

---

<div align="center">

### ✦ MuseCraft

**From Inspiration to Impact.**

*Every great release starts with an idea.*

If you find the project useful, consider giving the repository a ⭐.

</div>
