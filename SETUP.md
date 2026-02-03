# AssetHub Setup Guide

This guide will help you set up the AssetHub monorepo for development.

## Quick Start

### 1. Install All Dependencies

```bash
# Install root workspace dependencies
npm install

# Install backend dependencies
cd backend
composer install

# Install frontend dependencies
cd ../frontend
npm install
```

Or use the convenience script:
```bash
npm run install:all
```

### 2. Backend Configuration

```bash
cd backend

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Edit .env file and configure database:
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=assethub
# DB_USERNAME=your_username
# DB_PASSWORD=your_password

# Create database (if not exists)
# mysql -u root -p
# CREATE DATABASE assethub;

# Run migrations (creates all tables including Sanctum)
php artisan migrate
```

### 3. Frontend Configuration

```bash
cd frontend

# Environment is already configured in .env.local
# VITE_API_URL=http://localhost:8000
```

### 4. Start Development Servers

From the root directory:

```bash
# Start both backend and frontend
npm run dev
```

This will start:
- **Laravel API**: `http://localhost:8000`
- **React Frontend**: `http://localhost:5173`

Or start them separately:

```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend
npm run dev:frontend
```

## Project Structure

```
AssetHub/
├── backend/                 # Laravel API
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/ # API Controllers
│   │   │   └── Requests/    # Form Requests (Validation)
│   │   └── Models/          # Eloquent Models
│   ├── routes/
│   │   └── api.php          # API Routes
│   ├── database/
│   │   └── migrations/      # Database Migrations
│   └── config/
│       └── sanctum.php      # Sanctum Configuration
├── frontend/                # React Application
│   ├── src/
│   │   ├── lib/
│   │   │   └── api.ts       # API Client
│   │   ├── types/
│   │   │   └── index.ts     # TypeScript Types
│   │   ├── App.tsx          # Main App Component
│   │   └── main.tsx         # Entry Point
│   └── vite.config.ts       # Vite Configuration
├── docs/                    # Documentation
└── package.json             # Root Workspace Config
```

## Key Features

### Backend (Laravel)
- ✅ Laravel 12 (latest)
- ✅ API-only architecture
- ✅ Laravel Sanctum for SPA authentication
- ✅ CORS configured for React frontend
- ✅ API routes configured
- ✅ Ready for Resource Controllers

### Frontend (React)
- ✅ React 19 with TypeScript
- ✅ Vite for fast development
- ✅ Tailwind CSS for styling
- ✅ API client configured
- ✅ TypeScript types defined
- ✅ Proxy configured for API requests

## Next Steps

1. **Create Models & Migrations**: Follow the PRD to create Employee, AssetCategory, Asset, and Assignment models
2. **Create Controllers**: Implement Resource Controllers for each entity
3. **Create Form Requests**: Add validation for all write operations
4. **Build React Components**: Create UI components for each feature
5. **Implement Authentication**: Set up login/register flows with Sanctum

## Troubleshooting

### CORS Issues
- Ensure `SANCTUM_STATEFUL_DOMAINS` in `.env` includes `localhost:5173`
- Check that `APP_URL` in `.env` matches your backend URL

### API Connection Issues
- Verify backend is running on port 8000
- Check `VITE_API_URL` in frontend `.env.local`
- Ensure Vite proxy is configured correctly in `vite.config.ts`

### Database Issues
- Verify MySQL is running
- Check database credentials in `.env`
- Run `php artisan migrate:status` to check migration status

## Development Best Practices

- Follow `.cursorrules.md` for coding standards
- Use Form Requests for all validation
- Keep controllers thin - move logic to services if needed
- Use TypeScript types consistently in frontend
- Test API endpoints before building UI components

