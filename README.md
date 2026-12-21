# MD. Nazmus Sadat Numan · Portfolio

Personal portfolio of **MD. Nazmus Sadat Numan**, Associate Software Engineer at Byte Innovations (Dhaka, Bangladesh).

Built with Next.js 16 (App Router), React 19 and TypeScript. The page is fully static, so it is fast and cheap to host on Vercel's free plan.

## What is included

- Home page with hero, about, experience timeline, work and academic projects, research, skills, education, certificates, FAQ and contact
- A case-study page for every project at `/projects/<slug>`, with breadcrumbs and its own share image
- CV and certificate preview in a pop-up (Google Drive PDF preview), plus download links
- SEO: per-page metadata and canonical URLs, Open Graph and Twitter images, `sitemap.xml` with all project pages, `robots.txt`, web manifest, icons, custom 404
- AEO / GEO (AI search): Schema.org JSON-LD (`ProfilePage`, `Person`, `Organization`, `SoftwareApplication`/`SoftwareSourceCode` per project, `BreadcrumbList`, research, FAQ), a visible FAQ and "Quick facts" written as short self-contained answers, a visible "Last updated" date, and `/llms.txt`
- Google Analytics 4 through `@next/third-parties` (loads only when `NEXT_PUBLIC_GA_ID` is set)
- Security headers, accessible markup (skip link, landmarks, focus styles, reduced-motion support)

## Link previews (LinkedIn, Facebook, WhatsApp, Instagram, X)

Every page has its own share image, title and description, so links look good wherever they are pasted.

- Home page image: `public/og-image.jpg` (1200 × 630 JPEG, about 95 KB)
- Project pages: `public/og/<project-slug>.jpg`, for example `/projects/expert-ats`
- To change an image, replace the file with another 1200 × 630 JPEG under 300 KB (WhatsApp skips large images).

Before sharing for the first time:

1. Set `NEXT_PUBLIC_SITE_URL` in Vercel to your final address and redeploy. Share images must use the real domain, not `localhost`.
2. **LinkedIn:** paste the URL into the Post Inspector (https://www.linkedin.com/post-inspector/) and press Inspect. This also refreshes an old preview.
3. **Facebook and Instagram:** paste the URL into the Sharing Debugger (https://developers.facebook.com/tools/debug/) and press **Scrape Again**. Instagram DMs use the same preview.
4. **WhatsApp:** it caches previews for a while. To force a new one, share the link with a harmless query, for example `https://your-domain/?v=2`.

## Edit content

All text lives in `lib/data.ts`. Change it there and the page, JSON-LD and `/llms.txt` update together.

- CV: replace the file in Google Drive (same link) or change `CV_ID` in `lib/data.ts`. `/cv` on your site redirects to it, so you can share `https://your-domain/cv`.
- Images: `public/images/`

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

## Environment variables

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID, e.g. `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_SITE_URL` | Final site URL, e.g. `https://sadatnuman.vercel.app` (used for canonical, sitemap and JSON-LD) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Optional Google Search Console verification code |

## Deploy on Vercel

1. Push this repo to GitHub.
2. In Vercel: **Add New → Project → Import** `sadatnuman/Portfolio`. The framework is detected as Next.js; keep the defaults.
3. Add the environment variables above (Production), then **Deploy**.
4. After the first deploy, set `NEXT_PUBLIC_SITE_URL` to your real domain and redeploy.
5. In Google Search Console, add the site and submit `https://YOUR-DOMAIN/sitemap.xml`. Do the same in Bing Webmaster Tools (ChatGPT and Copilot search use Bing's index).
