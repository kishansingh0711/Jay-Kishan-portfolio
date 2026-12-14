# Jay Kishan | Portfolio

React + Vite + TypeScript + Tailwind + Three.js + Motion.

## Run on your laptop
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build
npm run typecheck  # optional TypeScript check
```

## Edit anything
**All text lives in `src/data/content.ts`.** Change it there and the website, chatbot and the downloadable ATS CV all update together.

Things marked `TODO` in that file:
- Projects: replace the "Coming soon" placeholders (name, description, tech, `github`, `preview` screenshot in `public/images`).
- Achievements: add certificate/photos in `public/images` and list them in `photos`.
- `site`: your real Vercel link (also update it in `index.html`, `public/robots.txt`, `public/sitemap.xml`).
- `showPhone`: set `true` to include your phone number in the downloaded CV.

## LeetCode graph
`api/leetcode.js` is a Vercel serverless function that reads your public LeetCode stats on the server. It works automatically after deploying on Vercel. On `npm run dev` the site falls back to public community APIs (may be slow or unavailable).

## Deploy
1. Push this folder to a GitHub repo.
2. vercel.com → Add New Project → import the repo → Deploy (settings are auto-detected).
3. After every change: `git add . && git commit -m "update" && git push`. Vercel redeploys and the CV updates with it.
