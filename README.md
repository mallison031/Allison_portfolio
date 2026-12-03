# Systems in Motion

A portfolio for Allison, a full-stack developer building payment systems on Stellar/Soroban — the
kind of work that is usually described in diagrams, here run as motion.

Live: https://systems-in-motion.vercel.app

## What is on the page

- **Two case films, built in code.** A 36-second showreel and a 70-second Accensa case film are
  JavaScript timelines, not video files: each scene is a component with a start, an end and a render
  function. They autoplay muted and loop; sound (Web Audio ticks and chords) starts only after a
  gesture. Each film has captions, a full transcript, chapter buttons, and a reduced-motion path that
  steps scene by scene.
- **Open-source chapters.** Accensa, Pactwright and Tollcraft, each with the problem it answers, the
  path it takes, and proof drawn from the repositories.
- **Products and the commit record.** NEAR guarantees, a self-reconciling store, a Telegram signal
  desk, a one-page invitation — plus the 2026 commit index the structure was derived from.
- **The plan.** [`motion-graphics-portfolio-plan.md`](./motion-graphics-portfolio-plan.md) records the
  GitHub contribution analysis (1,755 commits; Stellar/Soroban at 81%) that decided what the site
  leads with.

## Stack

React 19, TypeScript, Vite 7. No UI framework — a small CSS design system of colour fields and
Archivo condensed type, with fluid container-query sizing inside the film stage.

## Run it

```sh
npm install
npm run dev       # http://127.0.0.1:5173
npm run build     # typecheck, then production build to dist/
npm run preview   # serve the production build
```

## Layout

```
src/
  components/     sections, FilmPlayer, and scenes.tsx (film timelines)
  content/        work.ts — the repository record
  lib/            audio cues and motion hooks
  styles.css      design tokens and page styles
  films.css       scene and stage composition
public/images/    site captures and interface specs used on the page
```

## A note on the media

The films are code, not footage. The images are captures of the live Pactwright and Tollcraft sites,
a local Accensa run, and Stride's interface specification. Accensa and Pactwright are testnet
software; Accensa is unaudited.

## Deployment

Vercel, production alias https://systems-in-motion.vercel.app.
