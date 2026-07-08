# Database Migration Plan

Routes still using mock-backed data should be migrated to Prisma in follow-up work.

Current priorities after the `Food` search route:
- `GET /api/dashboard/today`
- `GET/POST /api/food-logs`
- `POST /api/barcode/lookup`
- `GET /api/meals/suggestions`
- `GET /api/insights/progress`
- `GET /api/profile`
- `GET/POST /api/water`
- `GET/POST /api/weight`

Suggested sequence:
1. Replace each read path with Prisma queries.
2. Replace each write path with Prisma create/update flows.
3. Remove matching mock-data dependencies once each route is verified.
4. Add route-level tests after each migration slice.
