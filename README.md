# trandhquan-my-personal-library

A premium, lightweight, responsive personal library bookshelf web application. It acts as a curated digital catalog for my notebooks, academic papers, and technical books.

## Tech Stack
- **Bundler**: Vite
- **UI Logic**: Vanilla Javascript (SPA router, client-side live filter search, HTML5 canvas eye diagram animation)
- **Styling**: Vanilla CSS (terracotta & ink typography design system)

## Local Development
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the dev server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Deploying to Vercel
This project is configured as a static Vite application and can be linked directly to Vercel for continuous deployment on push.

## Interactive cognitive psychology chapter

Open `/cognitive/` on the Vite server. The chapter is a standalone entry point accessible without a library key. The original reader remains at `/#/cognitive/ch4`. Deploy the complete `dist/` directory with directory index support.

The chapter uses local fonts and assets. Bookmarks and theme preferences persist in local storage. Trial results stay in memory until the reader resets or changes sections. These demonstrations are for learning and do not provide a clinical assessment.

- `cognitive/lessons.js` contains the Vietnamese text, citations and review questions.
- `cognitive/labs.js` handles trials and the equal-variance signal detection model.
- `cognitive/chapter.js` manages navigation, keyboard controls via the lab lifecycle, and preferences.

After building, check `/cognitive/` in mobile and desktop viewports. Complete the Stroop warm-up, choose a color on each of 12 trials, then run the visual search task. In the signal simulation at d′ = 2 and k = 1, expect 84 hits and 16 false alarms. At d′ = 0 both rates should be equal. Compare two change detection scenes and finish the review quiz.

## Storytelling and publishing

Open `/storytelling/` to read the six craft lessons and `/storytelling/#studio` for the writing workshop. Reader navigation and theme controls live in `src/reader.js`. The chapter keeps notes and the draft in browser local storage on the current origin. Download the text file before switching browsers or clearing site data.

For routine chapter updates, include the production release in the delivery. Build with `npm run build`, test the affected routes on desktop and mobile, then publish the tested changes on `main`. Vercel automatically builds the linked `trandhquan-my-personal-library` project from this branch. Confirm the production deployment is ready and verify the affected pages at `https://trandhquan-my-personal-library.vercel.app/`.

## Investments

Open `/investing/` or link directly to `/investing/#ch18`. The old hash routes `/#/investing` and `/#/investing/ch1` through `ch28` redirect to the public reader. The four original private notes remain behind the library gate at `/#/investing/notes1` through `notes4`.

The seven parts follow the chapter order of Bodie, Kane and Marcus, *Investments*, 10th ed. Each `src/pages/investing_chN.js` exports original Vietnamese teaching material, an applied exercise and a self-check. The matching entry in `investing/models.js` supplies the numerical experiment. The first slider is the horizontal axis and all other assumptions stay fixed when plotting. Percent inputs use percentage points.

Run `node investing/models.test.js` and `npm run build`. Check the index, chapter links, quizzes, local notes, reset buttons and the non-convergent Gordon case on desktop and mobile. The old `scaffold_investing.py` predates the reader and would overwrite the course. Edit the chapter modules directly.

The Investments reader starts with a visual experiment. Each entry in `investing/experiments.js` defines three guided stops, a goal, its numerical check and a hint. The SVG renderer in `investing/scenes.js` receives the same inputs and computed outputs as the sensitivity chart. `investing/lab.js` interpolates controls during playback, pauses for manual interaction and disposes of animations on navigation. The reduced-motion setting skips automatic playback and transitions.

Run `node investing/models.test.js` to check every scenario, including whether challenge solutions are reachable on the slider grids.

## Principles of Accounting

Open `/accounting/` from the Vite server. This public Vietnamese chapter contains 36 interactive lessons covering the chapter sequence in the two OpenStax Principles of Accounting volumes, followed by seven extensions. Each lesson has a two-variable sensitivity plot, live calculations, a decision case and a numeric exercise. The `/accounting/#workshop` simulator posts 16 journal entries to a ledger, trial balance and four financial statements. Monetary examples use hypothetical amounts, generally in millions of VND.

Run `node --test accounting/course.test.js` to check course data, scenarios and financial statement reconciliation. Reading progress, bookmarks, theme and notes use browser local storage. Simulated journal entries reset when leaving the workshop.

## Principles of Auditing

Open `/auditing/` for 40 Vietnamese cases on audit principles, planning, controls, substantive procedures, cycles, reporting and related services. The reading list links to the textbook outline, ACCA AA and international standards. Each case includes three sources and a choice of audit response. Eleven labs cover tracing, materiality, sampling, bank reconciliation, estimates, liquidity and reporting, among other topics.

Open `/auditing/#case` to reconcile six workpapers for a fictional audit. Selections persist for the tab session. Lesson notes, completion, bookmarks and theme stay in local storage. Test the curriculum and calculations with `node --test auditing/audit.test.js`.

## Business Administration

Open `/business/` for 48 visual-first Vietnamese lessons structured in three interactive tiers: Tier 1 preserves Quán Mộc intuition scenarios and 20 quantitative models (`business/labs.js`); Tier 2 pairs 144 animated SVG mechanism scenes (`business/visual-engine.js`, `business/data/visuals/*.js`), 48 live formula playgrounds, and 48 step-through non-café worked examples (`business/data/*.js`) with on-demand explanations and `/accounting/` cross-links; Tier 3 reinforces mastery with 144 interactive flip-contrast trap cards and 4-option multi-variable mini-cases.

In `/business/#moc`, run a fictional café through six months. The model uses thousands of VND internally and explicitly separates cash, receivables, ingredients, waste and operating profit. Monthly results are deterministic. Browser local storage holds committed plans, notes, progress, bookmarks and theme preferences. Run `node --test business/core.test.js` for content, math-formatting, SVG visual-engine, schema, model and accounting checks.

