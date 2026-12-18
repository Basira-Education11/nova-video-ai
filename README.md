# NOVA VIDEO AI

Create. Imagine. Inspire.

NOVA is a bilingual (Arabic/English), mobile-first AI video creation workspace.

## Current MVP
- Bilingual dashboard and studio UI
- Video project setup (category, visual style, language, duration)
- Prompt-to-storyboard draft (local, rule-based)
- Local project library using browser storage
- Free prototype plan

## Important
This MVP does **not** generate or render AI videos yet. It creates storyboard drafts only. Real video generation requires a server-side integration with a video provider. Never put API keys in browser code.

## Run locally
```bash
npm install
npm run dev
```

Built with React + Vite.


## Multi-engine foundation
The studio now includes a provider selector for PixVerse, Kling, Runway, and Luma.
The selector is an integration-ready UI only: **no provider API is connected and no real video is generated yet**.
Provider credentials must be stored as server-side environment variables and requests must pass through a server endpoint. Never expose provider keys in Vite client variables or browser code.

See [docs/VIDEO_ENGINE_INTEGRATION.md](docs/VIDEO_ENGINE_INTEGRATION.md) for the integration plan.
