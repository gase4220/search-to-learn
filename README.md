# Cloudflare Fullstack Template

- A minimal, production-ready fullstack template using Cloudflare Workers, Next.js 15, D1 Database, and R2 Storage, managed with Turborepo.
- このリポジトリは、Cloudflareエコシステムを活用したモダンフルスタックアプリケーション開発のための実用的なテンプレートとして設計されています。

## 🚀 Quick Start

```bash
# Clone the template
git clone <your-repo-url>
cd cloudflare-fullstack-template

# Install dependencies
bun install

# Start development
bun dev
```

## 🏗️ Architecture

```
cloudflare-fullstack-template/
├── apps/
│   ├── backend/          # Hono API + D1 + R2
│   └── frontend/         # Next.js 15 + TypeScript
├── packages/
│   └── shared/           # Shared types and utilities
└── turbo.json           # Turborepo configuration
```

## 🛠️ Tech Stack

### Backend (Cloudflare Workers)

- **Framework**: [Hono](https://hono.dev/) - Ultra-fast web framework
- **Database**: [D1](https://developers.cloudflare.com/d1/) - SQLite at the edge
- **ORM**: [Drizzle](https://orm.drizzle.team/) - TypeScript ORM
- **Storage**: [R2](https://developers.cloudflare.com/r2/) - Object storage
- **Authentication**: [Better Auth](https://better-auth.com/) - Modern auth for the web
- **Validation**: [Zod](https://zod.dev/) - TypeScript-first schema validation

### Frontend (Next.js)

- **Framework**: [Next.js 15](https://nextjs.org/) with App Router
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **State Management**: [SWR](https://swr.vercel.app/)
- **TypeScript**: Full type safety across the stack

### Monorepo Management

- **Build System**: [Turborepo](https://turbo.build/)
- **Package Manager**: [Bun](https://bun.sh/)

- バックエンド: Cloudflare Workers + Hono + D1 + R2
- フロントエンド: Next.js 15 + TailwindCSS + shadcn/ui
- 開発環境: Turborepo + TypeScript + Drizzle ORM
- デプロイ: Cloudflare Workers

## 📦 Available Scripts

```bash
# Development
bun dev          # Start all apps in development mode
bun build        # Build all apps
bun lint         # Lint all packages
bun typecheck    # Type check all packages
bun deploy       # Deploy all apps

# Formatting
bun format       # Format code with Prettier
```

## 🗄️ Database Setup

1. Create a D1 database:

```bash
cd apps/backend
npx wrangler d1 create my-database
```

2. Update `wrangler.jsonc` with your database ID

3. Run migrations:

```bash
bun db:migrate
```

## 📁 R2 Storage Setup

1. Create an R2 bucket:

```bash
npx wrangler r2 bucket create my-bucket
```

2. Update `wrangler.jsonc` with your bucket name

## 🔐 Authentication Setup

This template includes **Better Auth** for modern authentication:

### Features

- **Email/Password** authentication
- **Session management** with secure cookies
- **OAuth providers** (GitHub, Google, etc.) ready
- **TypeScript-first** with full type safety
- **Production-ready** security

### Quick Setup

1. Database tables are automatically created with migrations
2. Better Auth is integrated at `/api/auth/*` endpoints
3. Frontend auth client is pre-configured

### API Endpoints

- `POST /api/auth/sign-up` - Create new account
- `POST /api/auth/sign-in` - Sign in
- `GET /api/auth/session` - Get current session
- `POST /api/auth/sign-out` - Sign out

### Frontend Usage

```typescript
import { useSession, signIn, signUp } from '@/lib/auth/auth-client';

// Get current session
const { data: session } = useSession();

// Sign up
await signUp.email({
  email: 'user@example.com',
  password: 'password',
  name: 'John Doe',
});

// Sign in
await signIn.email({
  email: 'user@example.com',
  password: 'password',
});
```

## 🚢 Deployment

### Backend (Cloudflare Workers)

```bash
cd apps/backend
bun deploy
```

### Frontend (Cloudflare Pages)

```bash
cd apps/frontend
bun deploy
```

## 🔧 Environment Variables

Create `.env.local` files in each app:

### Backend (`apps/backend/.env.local`)

```
DATABASE_URL="your-d1-database-url"
R2_BUCKET_NAME="your-r2-bucket"
```

### Frontend (`apps/frontend/.env.local`)

```
NEXT_PUBLIC_API_URL="your-backend-url"
```

## 🔍 Examples & Usage

This template includes comprehensive examples for each Cloudflare service:

### 📊 Database Examples (`/examples/database`)

- **CRUD Operations** with D1 + Drizzle ORM
- **Type-safe** database queries
- **Migration** management
- **Validation** with Zod schemas

### 💾 Storage Examples (`/examples/storage`)

- **File Upload** to R2 bucket
- **Signed URLs** for secure access
- **File Management** (list, delete)
- **Metadata** handling

### 🔐 Authentication Examples

- **Email/Password** authentication
- **Session management**
- **Protected routes** middleware
- **React hooks** integration

Visit `http://localhost:8787/developer/ui` for interactive API documentation!

## 📚 Learn More

- [Cloudflare Workers](https://developers.cloudflare.com/workers/)
- [Hono Documentation](https://hono.dev/)
- [Better Auth Documentation](https://better-auth.com/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Turborepo Documentation](https://turbo.build/repo/docs)

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

MIT License - see the [LICENSE](LICENSE) file for details.
