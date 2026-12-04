# SkillKwiz website

Next.js 15 (App Router) + Tailwind CSS.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (type-checked)
npm start
```

## Where things live

| What | File |
| --- | --- |
| Header (logo, nav, Sign Up) | `components/site-header.tsx` |
| Hero slider (4 slides, banner text) | `components/hero-slider.tsx` → `SLIDES` array |
| Sign-up modal | `components/sign-up-modal.tsx`, opened via `useSignUp()` |
| Thank-you popup | `components/thank-you-modal.tsx` |
| Scroll animations | `components/reveal.tsx` + `.reveal` styles in `app/globals.css` |
| Video with poster | `components/video-player.tsx` |
| Downloadable sample files | `public/downloads/` |

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com: **Add New → Project**, import the repository, keep the detected
   **Next.js** preset (build `npm run build`), and click **Deploy**.

Or from a terminal: `npm i -g vercel`, then `vercel` (preview) and `vercel --prod`.
