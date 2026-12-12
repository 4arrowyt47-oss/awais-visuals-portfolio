# AWAIS VISUALS — Video Editor Portfolio

A single-page portfolio built with Next.js (App Router), React, TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint
npm run typecheck
```

In `npm run dev`, dashed **"Setup:"** notes appear wherever something still needs configuring. They never appear in the production build.

## 1. Links, email, and site URL

Copy `.env.example` to `.env.local`, fill in the values, and restart the dev server:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Live domain, used for the canonical URL, Open Graph, and the sitemap |
| `NEXT_PUBLIC_LINKEDIN_URL` | LinkedIn profile URL |
| `NEXT_PUBLIC_BEHANCE_URL` | Behance profile URL |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Business email, used for the mailto fallback |
| `NEXT_PUBLIC_FORM_ENDPOINT` | Optional form-provider endpoint, such as Formspree |

If a social URL is missing, the matching button is hidden in production. It never points to a placeholder account.

### How the contact form behaves

1. If `NEXT_PUBLIC_FORM_ENDPOINT` is set, the form POSTs JSON to that endpoint and shows a real success or error result.
2. If only `NEXT_PUBLIC_CONTACT_EMAIL` is set, the form opens the visitor's email app with the message already filled in. The page says so; it doesn't claim the message was sent.
3. If neither is set, the form shows an error explaining that it isn't connected yet.

The form is protected against spam by a honeypot field and a minimum fill time.

## 2. Videos and thumbnails

| What | Where |
| --- | --- |
| Showreel | `public/videos/awais-visuals-showreel.mp4` (poster: `public/images/awais-visuals-showreel-poster.jpg`). Paths, aspect (`vertical` / `landscape`) and runtime live in `media` in `src/data/site-config.ts`. |
| Project thumbnails | `public/images/projects/<id>.jpg` |
| Project videos | `public/videos/projects/<id>.mp4`, or a YouTube, Vimeo, or direct `.mp4` URL |
| Hero portrait (optional) | Set `media.portrait` in `src/data/site-config.ts` |
| AI Lab comparison | `public/images/ai-lab/concept.jpg`, `ai-visual.jpg`, `final.jpg` |

Missing local files are detected at build time (`src/lib/media.ts`), so the site shows its designed placeholders instead of broken images or empty players. **After adding media, rebuild or restart the server.**

## 3. Content files (`src/data/`)

- `projects.ts` holds the portfolio entries. Each one is currently a **sample slot** (`placeholder: true`), shown with a "Sample" badge. Replace the text and media, then set `placeholder: false`.
- `services.ts` holds the 14 service cards.
- `tools.ts` holds the tools section. Add the specific AI tools you use to the `products` arrays.
- `experience.ts` holds the HesoDevix Studio entry. Add the start date, check the responsibilities, and add selected work.
- `content.ts` holds the workflow steps, value propositions, AI Lab settings, and contact form options.
- `site-config.ts` holds the brand (AWAIS VISUALS), personal name, WhatsApp number, availability indicator, media paths, and SEO text.

## Deploying to a live server

### Vercel (recommended, free tier available)

1. Push this folder to a GitHub repository.
2. On [vercel.com](https://vercel.com), choose **Add New → Project** and import the repository. The defaults work as-is: framework Next.js, build command `next build`.
3. Under **Settings → Environment Variables**, add the `NEXT_PUBLIC_*` values from `.env.example`.
4. Click **Deploy**. Redeploy whenever you change environment variables, because they're baked in at build time.

If `NEXT_PUBLIC_SITE_URL` isn't set, the canonical URL, sitemap, and Open Graph tags automatically use the Vercel production domain. Set it once you connect a custom domain.

### Any Node.js host (VPS, Render, Railway, Hostinger Node, etc.)

```bash
npm ci
npm run build
npm start -- -p 3000   # run behind Nginx or your host's proxy; use pm2 to keep it alive
```

Node 18.18 or newer is required. The build downloads Google Fonts, so it needs internet access.

### Checklist before going live

- [ ] `.env` values set: site URL, LinkedIn, Behance, email, and optionally the form endpoint
- [ ] Showreel and at least a few real projects added; sample slots replaced or removed
- [ ] Employment start date added in `src/data/experience.ts`
- [ ] Contact form tested once on the live domain

Security headers and media caching are already configured in `next.config.ts`.

## Remote thumbnails

If thumbnails are hosted on a CDN, add its host to `images.remotePatterns` in `next.config.ts`.
