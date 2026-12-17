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
