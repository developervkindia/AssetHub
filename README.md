# AssetHub - Monorepo

Internal Asset Management System built with React (Frontend) and Laravel (Backend).

## Project Structure

```
AssetHub/
├── backend/          # Laravel API
├── frontend/         # React Application
├── docs/            # Documentation
└── package.json     # Root workspace configuration
```

## Prerequisites

- PHP >= 8.1
- Composer
- Node.js >= 18.0.0
- npm >= 9.0.0
- MySQL >= 8.0

## Setup

### 1. Install Dependencies

```bash
# Install root dependencies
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

### 2. Backend Setup

```bash
cd backend

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Configure database in .env file
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=assethub
# DB_USERNAME=your_username
# DB_PASSWORD=your_password

# Run migrations (includes Sanctum tables)
php artisan migrate
```

### 3. Frontend Setup

```bash
cd frontend

# Copy environment file
cp .env.example .env.local

# Configure API URL in .env.local
# VITE_API_URL=http://localhost:8000
```

## Development

### Run Both Services

```bash
# From root directory
npm run dev
```

This will start:
- Laravel API on `http://localhost:8000`
- React frontend on `http://localhost:5173` (Vite default)

### Run Services Separately

```bash
# Backend only
npm run dev:backend

# Frontend only
npm run dev:frontend
```

## Architecture

### Backend (Laravel)
- API-only architecture
- Laravel Sanctum for authentication
- RESTful API endpoints
- Follows MVC pattern with Resource Controllers
- Form Requests for validation
- Eloquent ORM for database operations

### Frontend (React)
- Vite for build tooling
- TypeScript for type safety
- Modern React with hooks
- API client for Laravel backend
- Responsive UI with Tailwind CSS

## Documentation

- [PRD.md](./PRD.md) - Product Requirements Document
- [docs/CURSOR_CONTEXT.md](./docs/CURSOR_CONTEXT.md) - Development context
- [.cursorrules.md](./.cursorrules.md) - Development rules

