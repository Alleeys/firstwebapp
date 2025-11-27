# firstwebapp — Minimal Express greeting card

This repository contains a tiny Node.js + Express web app that serves a static greeting card page and provides a small API for quick checks.

Files added in this change:

- `server.js` — Express server and static file hosting
- `package.json` — scripts and dependencies
- `public/index.html` — greeting page shown at `/`
- `public/style.css` — basic CSS for the page
- `public/images/card.svg` — sample card artwork (SVG) based on the attached image
- `test/server.test.js` — tiny test harness using `supertest`

## Build and run (developer / local)

Requirements: Node.js 18+ and npm installed.

Install dependencies:

```bash
npm install
```

Start the server (production mode):

```bash
npm start
```

Start with auto-reload during development (requires `nodemon` which is included in devDependencies):

```bash
npm run dev
```

Open http://localhost:3000 in a browser to view the greeting card. API endpoints:

- `GET /api/info` — small JSON payload
- `GET /health` — health check (returns `OK`)

Run the tiny built-in test script:

```bash
npm test
```

---

If you'd like me to embed the exact attached image file rather than the placeholder SVG, I can add it to `public/images` and update `index.html`. Also I can add a Dockerfile or CI workflow — tell me which you'd like next.

