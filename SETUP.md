# Setup Guide

This guide will help you set up the Cloudflare Fullstack Template for development and production.

## Prerequisites

- Node.js 18 or later
- Bun 1.0 or later
- Cloudflare account
- Git

## Quick Start

1. **Clone the template**:
   ```bash
   git clone <your-repo-url>
   cd cloudflare-fullstack-template
   ```

2. **Install dependencies**:
   ```bash
   bun install
   ```

3. **Setup Cloudflare resources**:
   ```bash
   # Create D1 database and R2 bucket
   cd apps/backend
   bunx wrangler d1 create my-database
   bunx wrangler r2 bucket create my-bucket
   
   # Generate TypeScript types
   bun cf-typegen
   ```

4. **Configure environment variables**:
   ```bash
   # Backend
   cd apps/backend
   cp .env.example .env.local
   # Edit .env.local with your values. 
   - Get the variables via Cloudflare Dashboad.
   
   # Frontend
   cd ../frontend
   cp .env.example .env.local
   # Edit .env.local with your values
   ```

5. **Update configuration files**:
   - Update `apps/backend/wrangler.jsonc` with your database ID and bucket name, and accound Id

6. **Run database migrations**:
   ```bash
   cd apps/backend
   bun db:generate
   bun db:migrate
   ```

7. **Start development**:
   ```bash
   # From root directory
   bun dev
   ```
- http://localhost:8787/developer/ui 👈 Swagger UI


## Detailed Setup

### Cloudflare D1 Database

1. Create a new D1 database:
   ```bash
   npx wrangler d1 create <my-database>
   ```

2. Copy the database ID from the output and update `apps/backend/wrangler.jsonc`:
   ```json
   {
     "d1_databases": [
       {
         "binding": "DB",
         "database_name": "my-database",
         "database_id": "your-actual-database-id",
         "migrations_dir": "drizzle"
       }
     ]
   }
   ```

3. Generate and run migrations:
   ```bash
   cd apps/backend
   bun db:generate
   bun db:migrate
   ```

   This creates all necessary tables including:
   - `todos` - Example data table
   - `user`, `session`, `account`, `verification` - Better Auth tables

### Cloudflare R2 Storage

1. Create a new R2 bucket:
   ```bash
   npx wrangler r2 bucket create my-bucket
   ```

2. Update `apps/backend/wrangler.jsonc`:
   ```json
   {
     "r2_buckets": [
       {
         "binding": "BUCKET", 
         "bucket_name": "my-bucket"
       }
     ]
   }
   ```

3. Set up a custom domain for your R2 bucket (optional but recommended):
   - Go to Cloudflare Dashboard > R2 > your-bucket > Settings
   - Add a custom domain
   - Update `apps/frontend/next.config.js` with your domain

### Environment Variables

#### Backend (`apps/backend/.env.local`)
- These are necessary to set up with Drizzle
```env
CLOUDFLARE_ACCOUNT_ID='hogehoge'
CLOUDFLARE_DATABASE_ID='hogehoge'
CLOUDFLARE_D1_TOKEN='hogehoge'
```

#### Frontend (`apps/frontend/.env.local`)
```env
NEXT_PUBLIC_API_URL="http://localhost:8787"
```

## Development

Start all applications in development mode:
```bash
bun dev
```

This will start:
- Backend API at `http://localhost:8787`
- Frontend at `http://localhost:3000`

## Commands Reference

```bash
# Development
bun dev              # Start all apps in development
bun build            # Build all apps
bun lint             # Lint all packages
bun typecheck        # Type check all packages

# Backend specific
cd apps/backend
bun dev              # Start backend only
bun deploy           # Deploy to Cloudflare Workers
bun db:generate      # Generate database migrations
bun db:migrate       # Run migrations locally
bun db:migrate:prod  # Run migrations in production

# Frontend specific
cd apps/frontend
bun dev              # Start frontend only
bun build            # Build frontend
bun deploy           # Deploy to Cloudflare Pages
```

## Troubleshooting

### Common Issues

1. **Database connection errors**:
   - Ensure your database ID is correct in `wrangler.jsonc`
   - Run migrations: `bun db:migrate`

2. **R2 bucket access errors**:
   - Verify bucket name in `wrangler.jsonc`
   - Check bucket permissions

3. **CORS errors**:
   - Update CORS origins in `apps/backend/src/index.ts`
   - Add your frontend domain to the allowed origins

4. **Build errors**:
   - Clear Turborepo cache: `rm -rf .turbo`
   - Reinstall dependencies: `rm -rf node_modules && bun install`

### Authentication Issues

5. **Better Auth setup**:
   - Database tables are automatically created with migrations
   - Visit `http://localhost:3000` to see the auth example
   - API endpoints are available at `/examples/auth/*`

### Getting Help

- Check the [Cloudflare Workers documentation](https://developers.cloudflare.com/workers/)
- Review [Better Auth documentation](https://better-auth.com/)
- Review [Turborepo documentation](https://turbo.build/repo/docs)
- Open an issue in the repository

## 🎯 What's Included

This template provides comprehensive examples for:

### 📊 Database Operations (`/examples/database`)
- Create, read, update, delete operations
- Type-safe queries with Drizzle ORM
- Zod validation schemas
- OpenAPI documentation

### 💾 File Storage (`/examples/storage`)
- File upload to R2 buckets
- Signed URLs for secure access
- File listing and deletion
- Metadata management

### 🔐 Authentication (`/examples/auth`)
- Email/password authentication
- Session management
- Protected route middleware
- React hooks integration

Visit `http://localhost:8787/developer/ui` for interactive API documentation!