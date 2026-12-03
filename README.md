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


## Latest UX update

- Maths memorization cards now use a two-handle range selector (start and end). Only questions inside that memorized range enter a session.
- The global content selector now filters dashboard library progress, learning cards and word lists, analytics coverage and selected-item statistics, revision counts, practice, flashcards and the mistake bank.
- The Workspace / current-page breadcrumb has been removed.
- Reduced card padding, grid gaps and vertical spacing while retaining touch-friendly controls.


## Word Power Made Easy course

The vocabulary library includes a session-first course for all 47 numbered sessions in the supplied edition. Sessions 18, 38 and 47 are cumulative checkpoints. The initial course bank contains 194 selected core vocabulary entries across the 44 learning sessions (the remaining three are comprehensive checkpoints). Each entry contains a concise paraphrased meaning, word-origin/memory cue and original example sentence, plus a learn / active-recall / multiple-choice practice flow. This is a curated first pass rather than every related word and exercise printed in the full book. Learners mark individual words as learned; only those learned words enter the global vocabulary practice and revision pool. Progress is stored in localStorage and included in the JSON backup.

The session sequence follows the uploaded book's contents. The in-app explanations and examples are concise study notes, not a verbatim reproduction of the book.


## Latest UX update

- The top content selector and theme control stay aligned to the right on desktop.
- Word Power Made Easy word learning can be toggled per word: mark learned / mark unlearned.
- Learning progress is counted from individual word IDs; completing a session does not automatically mark every word learned.
- Removed the redundant study instruction callout from the word card.
- Practice includes a dedicated Word Power session-test builder where multiple numbered sessions can be selected.
- Custom tests support four formats: four-option multiple choice, true/false, matching, and typed one-word/numeric answers.
- Maths topic cards can launch a topic-specific test using the same formats.
