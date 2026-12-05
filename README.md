# hackathon-kiroween-app

**Candlelight Interview** (working title) is a web app for developers who want to practice English technical interviews out loud. You name the company you are aiming for, then answer a skull-portrait interviewer in a candlelit manor. Every answer that passes moves you one step along a parchment map toward that company.

The idea came out of preparing for the Kiroween 2026 hackathon. It is now developed as a personal project.

Status: early development. Only the project skeleton and the theme exist so far.

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in a Chromium-based desktop browser.

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Run the production build |
| `npm run lint` | Run ESLint |

## Tech stack

Next.js (App Router), React, TypeScript, Tailwind CSS, and Framer Motion. Speech will use the browser's Web Speech API, and questions and feedback will come from the Claude API through a single server route.

## Project documents

Design notes are kept in [`docs/`](docs/) and are written in Korean.

## License

[MIT](LICENSE)
