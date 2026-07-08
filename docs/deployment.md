# Deployment Guide

## Required Environment Variables

Set these in the Vercel dashboard under Project Settings -> Environment Variables. Do not commit real values to the repo.

Required:
- `DATABASE_URL`: Neon pooled connection string for runtime traffic.
- `DIRECT_URL`: Neon direct connection string for Prisma migrations.

Optional, depending on future auth wiring:
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`

## Local Setup

1. Copy `.env.example` to `.env` or `.env.local`.
2. Replace the placeholder Neon values with the real pooled and direct connection strings.
3. Run:

```bash
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
```

4. Verify the database via:

```bash
npx prisma studio
```

## Vercel Build Notes

- No `vercel.json` override is required for the current standard Next.js App Router setup.
- `package.json` uses:
  - `build`: `prisma generate && next build`
  - `postinstall`: `prisma generate`
- Prisma client binary targets include `rhel-openssl-3.0.x` for Vercel's serverless runtime.

## Manual Vercel Dashboard Steps

1. Import the git repository into Vercel as a new project.
2. Add `DATABASE_URL` and `DIRECT_URL` in Project Settings -> Environment Variables.
3. Add values for Production, Preview, and Development environments.
4. Trigger the first deploy.
5. After deploy, verify:
   - `/api/health`
   - `/api/foods/search?q=roti`

## Git Requirement

Vercel auto-deploys from a connected git repository. If this local folder is not a git repo or has no remote, the developer must initialize/push it before Vercel can track deployments.

## Neon Preview Branching

Recommended: enable the Vercel-Neon integration from the Vercel Marketplace.

Benefits:
- Creates a Neon branch per Vercel preview deployment.
- Injects preview-specific `DATABASE_URL` and `DIRECT_URL` automatically.
- Prevents preview deployments from writing to production data.

If the integration is not enabled, Preview deployments will use whichever Neon credentials are manually set in Vercel. That means preview deploys can share production data unless separate preview env vars are configured.
