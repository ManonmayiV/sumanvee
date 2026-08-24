# SuManVee

**Creative Aesthetics and Party Styling**

A full-service event planning website built with Next.js (App Router), ready to deploy on Vercel.

## Features

- Branded hero with the SuManVee name and tagline.
- Interactive event categories — Traditional, Birthday Parties, Wedding Anniversaries, Marriages, Baby Showers. Selecting a category shows related decoration images.
- Services overview: Decorations, Food & Catering, Transportation, Priest Services, and Pooja Requirements & Flowers.
- Responsive layout and a contact section.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

**Option A — Vercel Dashboard**

1. Push this folder to a Git repository (GitHub/GitLab/Bitbucket).
2. Go to https://vercel.com/new and import the repository.
3. Vercel auto-detects Next.js. Keep defaults and click **Deploy**.

**Option B — Vercel CLI**

```bash
npm i -g vercel
vercel        # follow prompts for a preview deployment
vercel --prod # deploy to production
```

## Customize

- Event categories and their images live in `app/data.js`.
- Services also live in `app/data.js`.
- Update contact details in `app/page.js` (email / phone).
- Colors and styling are in `app/globals.css`.
