# NutriTrack Web

MVP scaffold for a calorie counter web application built with Next.js, TypeScript, Tailwind CSS, and Prisma.

## Included

- Public marketing pages
- Auth page shells
- Profile setup form
- Dashboard shell with calorie, macro, water, and meal sections
- Public calculator hub with dynamic calculator pages
- Calculator save, history, and apply-to-profile APIs
- Progress chart
- Prisma schema for core nutrition entities and calculator history
- Initial API routes with validation and mock-backed responses

## Start

```bash
npm install
npm run dev
```

## Environment

Copy `.env.example` to `.env` or `.env.local` and set at least `DATABASE_URL`.

Example PostgreSQL connection string:

```bash
DATABASE_URL="postgresql://postgres:password@localhost:5432/macromind?schema=public"
```

Full environment template:

```bash
DATABASE_URL=
NEXTAUTH_SECRET=
NEXTAUTH_URL=http://localhost:3000
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
USDA_API_KEY=
OPENFOODFACTS_BASE_URL=https://world.openfoodfacts.org
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
AWS_ACCESS_KEY=
AWS_SECRET_KEY=
S3_BUCKET_NAME=
```

## Database Setup

Create the local PostgreSQL database:

```bash
createdb macromind
```

Then run the Prisma setup:

```bash
npx prisma migrate dev --name add_calculator_history
npx prisma generate
npx prisma studio
```

## Notes

- Calculator persistence is implemented, but migration is blocked until `DATABASE_URL` is configured locally.
- The current auth layer still uses the demo session stub in `lib/auth.ts`, so save/history/apply flows currently act as the demo user until real auth is wired.
- Auth.js, Stripe, external nutrition APIs, barcode scanning, and AI food recognition are not wired yet.
