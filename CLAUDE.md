# uExel — Monorepo

## Project Overview
- **Company**: uExel
- **Frontend**: React 18+ + TypeScript + Vite — runs on `localhost:3000`
- **Backend**: NestJS 11 + TypeScript + TypeORM + PostgreSQL — runs on `localhost:8000`
- **Package Manager**: npm workspaces

---

## Commands

```bash
# Root — run both at once
npm run dev
npm run build
npm run lint

# Frontend only
cd frontend
npm run dev        # Vite dev server — localhost:3000
npm run build
npm run lint

# Backend only
cd backend
npm run start:dev  # NestJS watch mode — localhost:8000
npm run build
npm run test
npm run lint
```

---

## Folder Structure

```
uexel/
├── CLAUDE.md
├── package.json                        # npm workspaces root
│
├── frontend/
│   └── src/
│       ├── shared/                     # Code shared across multiple features
│       │   ├── components/             # Reusable UI components (Ant Design wrappers)
│       │   ├── hooks/                  # Generic hooks (useDebounce, useLocalStorage)
│       │   ├── store/                  # Redux store + slices (auth, ui)
│       │   ├── lib/                    # apiClient.ts, queryClient.ts, constants.ts
│       │   └── types/                  # Shared types (ApiResponse, Pagination)
│       └── pages/
│           └── [feature-name]/         # One folder per feature
│               ├── api/
│               │   └── index.ts        # Axios API calls for this feature only
│               ├── hooks/
│               │   └── index.ts        # React Query hooks for this feature only
│               ├── types/
│               │   └── index.ts        # TypeScript types for this feature only
│               ├── components/
│               │   └── FeatureName.tsx # Ant Design components
│               └── index.tsx           # Page entry point — layout only, no logic
│
├── backend/
│   └── src/
│       ├── main.ts                     # App entry — global prefix, pipes, swagger
│       ├── app.module.ts               # Root module
│       ├── common/
│       │   ├── guards/                 # JwtAuthGuard
│       │   ├── strategies/             # JwtStrategy (passport-jwt)
│       │   ├── decorators/             # @CurrentUser()
│       │   └── interceptors/           # ResponseInterceptor
│       └── modules/
│           └── [feature-name]/         # One folder per feature
│               ├── [feature].module.ts
│               ├── [feature].controller.ts
│               ├── [feature].service.ts
│               ├── entities/
│               │   └── [feature].entity.ts
│               ├── dto/
│               │   ├── create-[feature].dto.ts
│               │   └── update-[feature].dto.ts
│               └── [feature].spec.ts
│
└── .claude/
    ├── settings.json                   # Hooks + permissions
    ├── agents/
    │   ├── frontend-agent.md
    │   └── backend-agent.md
    └── commands/
        ├── feature.md                  # /feature command
        └── review.md                   # /review command
```

---

## API Contract

- **Base URL**: `/api`
- **Dev proxy**: `localhost:3000/api` → `localhost:8000/api`
- **All responses must follow this shape**:

```json
{ "data": {}, "message": "Action completed successfully", "statusCode": 200 }
```

---

## Existing Modules

| Module | Endpoints |
|--------|-----------|
| `users` | GET /users, POST /users, GET /users/:id, PATCH /users/:id, DELETE /users/:id |

---

## Frontend — Approved Libraries

Only the packages below are permitted. Installing anything outside this list requires team lead approval.

| Category | Package | Version |
|----------|---------|---------|
| Framework | `react`, `react-dom` | ^18.x |
| Routing | `react-router-dom` | ^6.x |
| HTTP client | `axios` | ^1.x |
| Server state | `@tanstack/react-query` | ^5.x |
| Global state | `@reduxjs/toolkit`, `react-redux` | ^2.x / ^9.x |
| UI components | `antd` | ^5.x |
| Icons | `lucide-react`, `react-icons` | latest |
| Build | `vite`, `typescript` | ^5.x |

**Forbidden — never install these:**

| Forbidden | Use instead |
|-----------|-------------|
| `zustand`, `jotai`, `mobx` | `@reduxjs/toolkit` |
| `swr`, `react-query` v3 | `@tanstack/react-query` v5 |
| `material-ui`, `chakra-ui`, `shadcn/ui`, `tailwindcss` | `antd` |
| `moment`, `dayjs` | Native JS `Date` |
| `lodash` | Native JS/TS |
| `react-hook-form`, `formik` | Ant Design `Form` |
| `styled-components`, `emotion` | Ant Design + CSS modules |

---

## Frontend — Code Rules

1. **Never use `useState + useEffect` to fetch API data** — always use React Query
2. **Never store server data in Redux** — React Query cache handles it; Redux is for auth and UI state only
3. **Never use `any` type** — TypeScript strict mode is enabled
4. **Never cross-import between features** — `pages/feature-a` must not import from `pages/feature-b`
5. **Component names**: PascalCase — `UserTable.tsx`
6. **Feature folder names**: kebab-case — `user-management/`
7. **Always import axios through** `@/shared/lib/apiClient` — never create a new axios instance

---

## Backend — Approved Libraries

| Category | Package |
|----------|---------|
| Framework | `@nestjs/common`, `@nestjs/core`, `@nestjs/platform-express` |
| Config | `@nestjs/config` |
| ORM | `@nestjs/typeorm`, `typeorm` |
| Database | `pg` |
| Auth | `@nestjs/jwt`, `@nestjs/passport`, `passport`, `passport-jwt` |
| Password | `bcryptjs` — salt rounds always `12` |
| Validation | `class-validator`, `class-transformer` |
| Helpers | `@nestjs/mapped-types` |
| Pagination | `nestjs-typeorm-paginate` |
| API Docs | `@nestjs/swagger` |
| WebSockets | `@nestjs/websockets`, `@nestjs/platform-socket.io`, `socket.io` |

**Forbidden — never install these:**

| Forbidden | Use instead |
|-----------|-------------|
| `prisma`, `sequelize`, `mongoose` | `typeorm` |
| `passport-local` | `passport-jwt` |
| `argon2`, `crypto-js` | `bcryptjs` |
| `@nestjs/mongoose` | TypeORM + PostgreSQL |
| Raw `pg` queries | TypeORM repository pattern |

---

## Backend — Code Rules

1. **`ParseUUIDPipe` on every `:id` param** — no exceptions
2. **`@UseGuards(JwtAuthGuard)` on every protected route**
3. **`@ApiTags` on every controller, `@ApiProperty` on every DTO field** — Swagger must always be up to date
4. **Throw only NestJS exceptions** — `NotFoundException`, `ConflictException`, `UnauthorizedException`, never `throw new Error()`
5. **`synchronize: false` in production** — never enable in prod
6. **bcryptjs salt rounds: always `12`**
7. **Response shape always**: `{ data, message, statusCode }`
8. **No `console.log`** — use NestJS `Logger`
9. **No `any` type**

---

## General Rules

- No direct commits to `main` or `master` — feature branches only
- No `console.log` in committed code
- TypeScript strict mode — `any` is forbidden everywhere

## Agents

- `frontend-agent` → owns `/frontend/` folder
- `backend-agent` → owns `/backend/` folder
