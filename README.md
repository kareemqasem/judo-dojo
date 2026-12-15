# Judo Dojo

A phone-first study and training app for judo: a technique library with swipe-through coach-card schematics, terms dictionary, spaced-repetition flashcards and quizzes, belt tracker, training journal, history timeline and culture — plus backup & restore. Works offline and installs to your home screen.

## Develop

```bash
npm install
npm run dev        # local dev server
npm test           # unit tests (vitest)
npm run e2e        # phone-viewport tests (playwright)
npm run build      # production build in dist/
```

Pushing to `main` builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`).

Content (technique details, schematics, history) should be checked with a qualified coach.
