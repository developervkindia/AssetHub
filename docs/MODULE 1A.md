CONTEXT:
You are working on AssetHub in a MONOREPO setup.
Backend is Laravel 10+, API-only.

All rules in:
- .cursorrules
- docs/CURSOR_CONTEXT.md
must be followed.

This module introduces Asset Categories used to classify company hardware
(e.g., Laptop, Monitor, Mobile Device).

This is a SIMPLE CRUD API with no business logic.

GOAL:
Build the Asset Categories BACKEND API.

IMPLEMENT:
- Migration: asset_categories
- Model: AssetCategory
- API Resource Controller
- FormRequest for validation
- API routes in routes/api.php

FIELDS:
- id
- name (required, unique)
- description (optional)

API ENDPOINTS:
- GET    /api/categories
- POST   /api/categories
- PUT    /api/categories/{id}
- DELETE /api/categories/{id}

RULES:
- JSON responses only
- Proper HTTP status codes
- Validation errors returned as JSON
- No relationships yet
- No auth complexity beyond basic protection

DO NOT:
- Create Blade views
- Touch frontend code
- Add extra fields
- Add relationships
- Refactor unrelated files

ACCEPTANCE CRITERIA:
- CRUD works correctly
- Unique name validation enforced
- Clean, readable, boring code
- No rules violated
