# Mandarin Studio

A self-contained Chinese learning app for vocabulary review, tone practice, quizzes, and handwriting drills.

Open `index.html` in a browser, or serve the directory with any static file server.

Run `node smoke-test.mjs` to check startup and core interactions without browser dependencies.

GitHub Pages deployment is configured in `.github/workflows/pages.yml`.

## Features

- Four themed Mandarin decks with hanzi, pinyin, translations, examples, tones, and component notes.
- Flashcard review with browser speech synthesis for pronunciation.
- Multiple-choice quiz with accuracy tracking.
- Tone contour practice drawn on canvas.
- Writing pad with character guide grid.
- Progress saved in `localStorage`.
