# Palimpsest

**A writing surface where nothing is ever truly erased.**

Every revision leaves a ghost. Pause while writing and a new layer is sealed beneath the ink. Peel the stack to read the archaeology of your own thinking.

Inspired by medieval manuscripts — parchment scraped and rewritten, older words still legible under the new.

## Why

Most editors treat the present as the only truth. Palimpsest treats revision as sedimentary: the current draft sits on top of every earlier version you paused long enough to commit. Ghosts of previous wording can show through while you write. A timeline lets you inspect any layer. A stack view lays out the full history.

No accounts. No cloud. Everything lives in your browser.

## Features

- **Idle commit** — stop typing for a few seconds (or blur the field) and the current draft becomes a permanent layer
- **Ghost depth** — overlay the last N previous layers as faint offset text while you write
- **Layer timeline** — scrub through every sealed version with timestamps and delta size
- **Archaeology view** — read all layers stacked, oldest at the bottom
- **Multiple documents** — each is its own palimpsest
- **Local-only** — `localStorage`, no network

## Stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- Zustand
- Lucide icons

## Quick start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build
npm run preview
```

## How layers work

1. You type into the live draft.
2. After ~2.8s of idle (or on blur), if the draft differs from the latest layer, a new layer is appended.
3. Title is derived from the first line of the text.
4. Ghosts render the most recent prior layers with decreasing opacity and slight offset — a visual residue of change.

This is intentionally simple and offline. There is no AI, no sync, no analytics.

## Privacy

- No network calls
- Data under `palimpsest:*` keys in `localStorage`
- Clearing site data clears your archive

## License

MIT
