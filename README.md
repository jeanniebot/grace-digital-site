# Grace Digital Implant Solutions Website

Premium Next.js marketing site for Grace Digital Implant Solutions.

## Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Local Development
```bash
npm install
cp .env.example .env.local
npm run dev
```
Open http://localhost:3000

## What’s Included
- Home, Services, Scan Submission, About, Contact pages
- Premium dark/luxury visual system
- Contact form API endpoint: `POST /api/contact`
- Scan intake API endpoint: `POST /api/scan-intake`
- Upload button uses `NEXT_PUBLIC_UPLOAD_URL`

## Form + Workflow Wiring (low cost)
1. Set `NOTIFICATION_WEBHOOK_URL` in `.env.local`
2. Point it to Make/Zapier/Slack webhook for notifications
3. Set `CONTACT_EMAIL_TO` for destination context
4. Set `NEXT_PUBLIC_UPLOAD_URL` to Dropbox/Drive file-request link

## Brand Assets
Put real assets into `public/brand/`:
- `logo.svg`
- `hero-lab.jpg`
- `team.jpg`

Temporary mark currently used: `public/brand/grace-mark.svg`

## One-Click / Fast Deploy (Vercel)
### Option A: Web UI (true one-click)
1. Push this folder to GitHub
2. Open: https://vercel.com/new
3. Import repo and deploy
4. Add env vars from `.env.example`

### Option B: CLI
```bash
npm i -g vercel
vercel
vercel --prod
```

## Quality Check
```bash
npm run lint
```
