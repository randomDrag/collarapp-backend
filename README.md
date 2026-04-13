# CollarApp Backend

NestJS Workspace — AI-Powered Pet Care Platform API

## Structure

```
collarapp-backend/
├── apps/api/src/          ← Main NestJS application
│   ├── main.ts
│   ├── app.module.ts
│   └── modules/           ← Feature modules (auth, users, pets, vets...)
├── libs/common/src/       ← Shared library (@app/common)
│   ├── constants/         ← Error codes, permissions, queue names
│   ├── enums/             ← Roles, status, auth providers
│   ├── decorators/        ← @CurrentUser, @Public, @RequirePermission
│   ├── guards/            ← JwtAuthGuard, RolesGuard, PermissionGuard
│   ├── interceptors/      ← Response, Logging, Timeout
│   ├── filters/           ← HttpExceptionFilter → COLLAR_ERR_XXX
│   ├── logger/            ← Winston logger
│   └── utils/             ← pagination, permission, jwt utils
├── database/
│   └── migrations/        ← TypeORM migrations only
└── .env.example
```

## Setup

```bash
cp .env.example .env
# Fill in all values

npm install
npm run start:dev
```

## API Docs

`http://localhost:3000/api/docs` — Swagger UI

## Base URL

`/api/v1`
