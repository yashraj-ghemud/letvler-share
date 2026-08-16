<p align="center">
  <img src="./.github/readme-assets/signal.gif" alt="Animated signal / product visual for letvler-share" width="100%" />
</p>

<h1 align="center">letvler-share</h1>

<p align="center"><strong>Letvler — a small React + Express app for ephemeral file sharing using random 2‑digit codes and filesystem storage.</strong></p>

<p align="center"><code>REPO//SIGNAL</code> · <code>SIGNAL / PRODUCT</code> · <code>LOOPING README EXPERIENCE</code></p>

## Live signal

| Lens | Readout |
| --- | --- |
| Portfolio lane | **SIGNAL / PRODUCT** |
| Code surface | **17** tracked files observed |
| Primary materials | **JSON, JavaScript, React JSX, Markdown** |
| Verification | **0** test-related files observed |

> A moving scan of the project surface. The animated frame above is a lightweight visual signature; the sections below remain the source of truth for implementation details.

## Motion map

`SIGNAL` → `SHAPE` → `RELEASE`

Use the animated banner as the first signal, then move into the implementation dossier. The recommended next step is to verify the documented setup command against the repository scripts before extending the project.

<details open>
<summary><strong>Open the full project dossier</strong></summary>

## Overview
A lightweight two-tier web app: a Vite React frontend and a Node/Express backend that accepts single-file uploads, returns a 2‑digit code (00–99), and serves the file for a short time. Files are stored under backend/uploads and mappings are kept in memory.

## What it does
- Users upload a single file via POST /upload and receive a random 2‑digit code.
- Consumers download a file by visiting /:code on the backend; the server replies with an Express res.download().
- Uploaded files are removed from memory and disk after 2 minutes (120000 ms) using setTimeout in backend/server.js.
- No database is used; metadata lives in an in-memory fileMap.

## Key capabilities
- Ephemeral sharing using 2‑digit codes (00–99).
- Automatic file deletion after exactly 2 minutes.
- Drag & drop and file-select UI in the frontend.
- Simple, minimal architecture intended for quick classroom sharing.

## Technology
- Node.js + Express (backend/server.js)
- Multer for multipart file handling
- cors middleware enabled on the backend
- React + Vite frontend (frontend/src/)
- Tailwind CSS (frontend/tailwind.config.js)
- Axios used by the frontend for HTTP requests
- Files stored on the backend filesystem under backend/uploads

## Repository structure
Top level (observed):
- README.md (this file)
- backend/ — Express server, multer storage, backend/uploads folder
- frontend/ — Vite + React app, Tailwind, frontend/render.yaml
- package-lock.json

Notable source locations:
- backend/server.js — core upload/download logic, generateCode(), in-memory fileMap, setTimeout cleanup
- backend/uploads — directory where uploaded files are written
- frontend/src/App.jsx — upload UI, posts to configured BACKEND_URL and navigates to BACKEND_URL/:code
- frontend/render.yaml — deployment guidance for Render (present in repo)

## Getting started
The repository includes a README with local start steps. Observed install/run commands in that README:

- Verify Node.js is installed:
  - `node --version`
  - `npm --version`

- Backend:
  - `cd backend`
  - `npm install`
  - `npm start`
  - (README indicates the backend runs on http://localhost:3000)

- Frontend:
  - `cd frontend`
  - `npm install`
  - `npm run dev`
  - (README indicates the frontend runs on http://localhost:5173)

These commands and ports are taken from the repository README; contributors should confirm runtime behavior against the actual code in backend/server.js and frontend configuration.

## Configuration
- Frontend expects a BACKEND_URL environment variable (frontend uses VITE_BACKEND_URL in the documented deployment guidance).
- The backend is configured in code (backend/server.js) and stores files under backend/uploads.
- There is deployment guidance for Render inside frontend/render.yaml and in the existing README.

The repository does not contain a centralized configuration manifest beyond the files above. To inspect and change runtime configuration, review:
- backend/server.js (code paths, upload handling, TTL)
- frontend/src/App.jsx (frontend → backend URL usage)
- frontend/render.yaml (observed deployment config)

## Development and quality notes
Observed limitations and gaps in the current codebase:
- Code generation: generateCode() returns a random 2‑digit value without checking for collisions — collisions can overwrite or confuse mappings.
- Multer configuration: no documented file size or MIME-type limits are enforced.
- In-memory fileMap: mappings are lost on server restart; orphan files may remain in backend/uploads.
- CORS: enabled broadly via app.use(cors()) with no origin restrictions.
- No rate limiting, authentication, or security headers (e.g., helmet).
- The README mentions GET /api/health, but backend/server.js does not implement a health endpoint.
- No tests, no CI workflows, and no linting/formatting config were observed.

These are facts from the repository and should guide development priorities.

## Safety and responsible use
There are important security and operational considerations present in the codebase:
- Unrestricted uploads (no size/type limits) may allow disk exhaustion or upload of undesirable content.
- Public, unauthenticated downloads: possession of a 2‑digit code grants access; codes are predictable and short.
- Collision risk for codes can cause accidental overwrites or inconsistent behavior.
- Open CORS and lack of rate-limiting increase exposure to abuse and DoS.
- No startup cleanup routine to remove files that may have been left behind after a crash or restart.

Recommended mitigations (based on repository audit observations):
- Add code uniqueness checks (retry generation until unused or return an error when exhausted).
- Configure multer limits (fileSize) and optional MIME/type whitelisting.
- Add rate limiting and security headers (express-rate-limit, helmet).
- Restrict CORS origins via configuration.
- Implement a startup cleanup to remove or reconcile stale files in backend/uploads.
Contributors should prioritize these fixes before using the app in untrusted/public environments.

## Contributing
There is no CONTRIBUTING.md observed. If you want to contribute or inspect internals, start by reviewing:
- backend/server.js — upload/download flow, generateCode(), TTL cleanup
- backend/uploads — storage behavior and possible orphan files
- frontend/src/App.jsx — upload UI and backend URL usage
- frontend/render.yaml — observed deployment settings

Suggested first PRs (based on repository findings): add code uniqueness handling, enforce multer limits, add a health endpoint, restrict CORS, and add basic rate-limiting. Create issues or PRs following the repository’s GitHub flow.

(There is no explicit contribution process or code of conduct documented in the repo files provided.)

</details>

---

<p align="center"><sub>README motion system · visual layer by RepoSignal · implementation details remain project-specific</sub></p>
