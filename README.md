# SereneMind — Private AI Therapy Sanctuary

SereneMind is a real-time, privacy-first AI therapeutic web application designed for calm, honest reflection. Built as a four-layer Node.js + React workspace, it pairs an editorial wellness interface with a dedicated clinical dialogue engine, encrypted session memory, optional cross-device journal sync, and unbiased global crisis support.

---

## Key Features

- **Four Evidence-Based Modalities**: Switch seamlessly between **Reflective Listening**, **Cognitive Reframing (CBT)**, **Values & Acceptance (ACT)**, and **Somatic & Grounding**.
- **Disciplined Clinical Dialogue**: Real-time Server-Sent Events (SSE) streaming with single-question pacing, rolling emotional theme memory, and observed cognitive-pattern tracking.
- **Guest-First Privacy & Off-the-Record Mode**: Start immediately without an account or sign-up wall. Toggle **Off-the-Record** anytime for zero server memory and zero local journal history.
- **Optional Account & Encrypted Sync**: Create an optional account backed by per-user salted `scrypt` password hashing, `HttpOnly` session cookies, and **AES-256-GCM encrypted SQLite** journal storage (`node:sqlite`), with one-click data wipe and full account deletion.
- **Nervous-System Grounding Tools**: Built-in **4-4-6 Breath Pacer** radial gauge and interactive **5-4-3-2-1** sensory grounding checklist.
- **Unbiased Regional Crisis Guardrails**: Two-stage pre-generation safety detection surfacing verified **Kenyan** (`1199`, `+254 722 178 177`, `0800 220 000`), **African** (South Africa `0800 567 567`, Nigeria `0800 800 2000`, Uganda `0800 212 121`, Ghana `0800 678 678`), and **International** (`988`, `116 123`, `findahelpline.com`) helplines.
- **Private Journal Vault**: Searchable reflection history with modality and mood filters, structured session summaries, full transcript reader, and **Markdown / JSON** export.
- **Daylight & Evening Modes**: Editorial theme system tuned for both daytime clarity and low-light evening calm.

---

## Workspace Architecture

| Layer | Purpose |
| :--- | :--- |
| **`client/`** | React 19, Vite, Tailwind CSS UI, `EditorialBanner` layout, real-time SSE workspace, grounding drawer, optional auth pages (`/signup`, `/signin`), and private journal vault. |
| **`server/`** | Express 5 API gateway handling SSE streaming (`/api/chat/stream`), reflection summaries (`/api/chat/summary`), auth (`/api/auth/*`), AES-256-GCM encrypted SQLite journal sync (`/api/journal/*`), in-memory TTL sessions, rate limiting, and zero-PII logging. |
| **`model/`** | Clinical conversation engine with system prompting, modality rules, single-question pacing, rolling context extraction, two-stage safety screening, and provider adapters (Anthropic Claude, OpenAI, and built-in local clinical engine). |
| **`shared/`** | Shared session, chat/SSE, auth/journal, and regional crisis helpline contracts consumed across `client/`, `server/`, and `model/`. |
| **`scripts/`** | Cross-platform development orchestrator running the auto-reloading API server and Vite frontend together. |

---

## Running Locally

### Prerequisites
- **Node.js 22+** (uses built-in `node:sqlite` and `node --test`)
- **npm 10+**

### Setup
```bash
git clone https://github.com/BlairByteWorks/serenemind.git
cd serenemind
npm install
npm run dev
```

Open **`http://localhost:5173`** in your browser (the Vite dev server proxies `/api` requests automatically to `http://127.0.0.1:3001`).

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start both the auto-reloading API server and Vite client |
| `npm test` | Run all clinical model evaluations and server API integration tests |
| `npm run test:model` | Run clinical safety, pacing, and summarizer unit tests |
| `npm run test:server` | Run Express auth, SSE streaming, and SQLite journal integration tests |
| `npm run lint:client` | Lint the React frontend with `oxlint` |
| `npm run build` | Build the production frontend bundle into `client/dist/` |

---

## Connecting a Live LLM Provider (Optional)

SereneMind works out of the box using its built-in local clinical engine. To connect Anthropic Claude or OpenAI:

1. Copy `.env.example` to `.env` in the repository root.
2. Set `APP_ANTHROPIC_API_KEY` (recommended: Claude Sonnet) or `APP_OPENAI_API_KEY`.
3. Restart `npm run dev`. Credentials are read strictly inside `model/` on the server and are never exposed to `client/`.

---

## Honest Boundaries & Crisis Support

SereneMind is an AI therapeutic companion built for reflection, emotional clarity, and evidence-based coping practice. It does not diagnose medical or psychiatric conditions, prescribe medication, or replace licensed clinical or emergency care.

If you are in immediate distress or physical danger, please reach a live counselor or emergency service right away:
- **Kenya**: Kenya Red Cross `1199` (24/7 toll-free) · Befrienders Kenya `+254 722 178 177` · Chiromo `0800 220 000` · Emergency `999` / `112`
- **Africa**: South Africa SADAG `0800 567 567` · Nigeria Safe Place `0800 800 2000` · Uganda MHU `0800 212 121` · Ghana MHA `0800 678 678`
- **International**: Call or text `988` (US & Canada) · `116 123` (UK) · [findahelpline.com](https://findahelpline.com/) (170+ countries)
