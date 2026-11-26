# Rattaless

**0% Ratta. 100% Recall.**

A mobile-first, offline-first study and revision companion for quantitative aptitude and vocabulary.

## Run locally

Requirements: Node.js 20+

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

## Included in this starter implementation

- Responsive desktop sidebar and mobile navigation
- Light and dark themes using DaisyUI 5
- Onboarding and daily goal setup
- Global content selector (All / Maths / Vocabulary)
- Per-topic and per-deck selection
- Memorized range controls for mathematics
- Starter word-root and vocabulary decks
- Practice sessions, feedback, mistake capture and session history
- Local browser persistence and JSON import/export
- Support the Developer page with the supplied UPI QR code

## Important implementation notes

- This is a functional MVP foundation, not a finished production release.
- Local progress is stored in the browser's localStorage. Clearing browser data can erase it; export a JSON backup periodically.
- The initial question pool includes working sample data for squares (1–32), cubes (1–25), tables (1–25), and unit-fraction percentage equivalents (1/1–1/25). Other listed maths areas are scaffolded in the library and need their verified question banks completed.
- The fraction–percentage content intentionally shows fraction, percentage, and mixed-fraction percentage only; no decimal column.
- The starter vocabulary deck uses original sample explanations and example sentences. It does not reproduce the copyrighted text or exercises of *Word Power Made Easy*.
- The first version uses a simple interval/accuracy foundation. Production spaced repetition should add per-item due dates, response-time tracking, confidence ratings and a tested scheduling algorithm.
- The uploaded UPI QR image is copied as `public/upi-qr.png`. Test it with multiple UPI apps and verify the recipient details before publishing.
- Add a privacy notice before public launch, explaining local storage and backup behaviour.
