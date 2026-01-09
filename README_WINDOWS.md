# SWEAT — Full Working Website (Windows)

## What this is
A working Next.js (App Router) affiliate click-out store with:
- /shop + product pages
- Supabase product catalog
- Cron ingestion endpoint
- Amazon PA-API integration (optional) with safe fallback to demo products

## Setup
1) Create Supabase project
2) Run SUPABASE_SCHEMA.sql
3) Copy .env.local.example -> .env.local and paste Supabase keys

## Run
```bash
npm install
npm run dev
```
Open: http://localhost:3000

## Seed catalog
```bash
curl "http://localhost:3000/api/cron/refresh?secret=YOUR_CRON_SECRET"
```
Open: http://localhost:3000/shop

## Deploy
Push to GitHub, import into Vercel, add env vars, then hit:
`https://YOUR-URL/api/cron/refresh?secret=...`
