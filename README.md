# MD. Nazmus Sadat Numan · Portfolio

Personal portfolio of **MD. Nazmus Sadat Numan**, Associate Software Engineer at Byte Innovations (Dhaka, Bangladesh).

Built with Next.js 16 (App Router), React 19 and TypeScript. The page is fully static, so it is fast and cheap to host on Vercel's free plan.

## What is included

- One-page portfolio with experience, research, projects, skills, education, certificates, FAQ and contact
- CV and certificate preview in a pop-up (Google Drive PDF preview), plus download links
- SEO: metadata, canonical URL, Open Graph and Twitter images, `sitemap.xml`, `robots.txt`, web manifest, icons
- AEO / GEO (AI search): Schema.org JSON-LD (`ProfilePage`, `Person`, `Organization`, projects, research, FAQ), a visible FAQ written as short self-contained answers, and `/llms.txt`
- Google Analytics 4 through `@next/third-parties` (loads only when `NEXT_PUBLIC_GA_ID` is set)
- Security headers, accessible markup (skip link, landmarks, focus styles, reduced-motion support)

## Edit content

All text lives in `lib/data.ts`. Change it there and the page, JSON-LD and `/llms.txt` update together.

- CV: replace the file in Google Drive (same link) or change `CV_ID` in `lib/data.ts`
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
