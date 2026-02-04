CONTEXT:
You are working on AssetHub in a MONOREPO setup.
Backend is Laravel 10+, API-only.

All rules in:
- .cursorrules
- docs/CURSOR_CONTEXT.md
must be followed.

This module introduces Employees.
Employees represent people who can be assigned company assets.

GOAL:
Build the Employees BACKEND API.

IMPLEMENT:
- Migration: employees
- Model: Employee
- API Resource Controller
- FormRequest for validation
- API routes in routes/api.php

FIELDS:
- id
- name (required)
- email (required, unique)
- department (required)
- designation (optional)
- status (active, inactive)

RULES:
- Email must be unique
- Inactive employees cannot receive assets (enforced later)
- JSON responses only
- Proper HTTP status codes
- Validation errors returned as JSON

API ENDPOINTS:
- GET    /api/employees
- POST   /api/employees
- PUT    /api/employees/{id}
- DELETE /api/employees/{id}

DO NOT:
- Add assignment logic
- Add relationships yet
- Add soft deletes unless required
- Touch frontend code
- Refactor unrelated files

ACCEPTANCE CRITERIA:
- CRUD works correctly
- Email uniqueness enforced
- Status stored correctly
- Clean, readable, boring code
- No rules violated
