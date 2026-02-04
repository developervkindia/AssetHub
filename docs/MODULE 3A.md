CONTEXT:
You are working on AssetHub in a MONOREPO setup.
Backend is Laravel 10+, API-only.

All rules in:
- .cursorrules
- docs/CURSOR_CONTEXT.md
must be followed.

This module introduces Assets.
Assets represent physical company hardware that can later be assigned to employees.

GOAL:
Build the Assets BACKEND API.

IMPLEMENT:
- Migration: assets
- Model: Asset
- API Resource Controller
- FormRequest for validation
- API routes in routes/api.php

FIELDS:
- id
- asset_name (required)
- serial_number (required, unique)
- category_id (required, foreign key)
- purchase_type (purchase, rent) - default: purchase
- purchase_date (optional)
- price (optional, numeric)
- condition (new, good, repair, damaged)
- status (available, assigned, maintenance)
- notes (optional)
- vendor_name (optional, required if purchase_type = rent)
- vendor_contact (optional, required if purchase_type = rent)
- vendor_address (optional, required if purchase_type = rent)

RULES (CRITICAL):
- serial_number must be UNIQUE
- condition and status are DIFFERENT concepts
- New assets default to:
  - condition = new
  - status = available
  - purchase_type = purchase
- status must be ENUM-controlled
- purchase_type must be ENUM-controlled (purchase, rent)
- category_id must reference asset_categories.id
- If purchase_type = rent, vendor_name, vendor_contact, and vendor_address are REQUIRED
- If purchase_type = purchase, vendor fields are optional and should be NULL

API ENDPOINTS:
- GET    /api/assets
- POST   /api/assets
- PUT    /api/assets/{id}
- DELETE /api/assets/{id}

DO NOT:
- Add assignment logic
- Add history tracking yet
- Add soft deletes unless required
- Touch frontend code
- Refactor unrelated modules

ACCEPTANCE CRITERIA:
- Assets can be created, updated, deleted
- Serial number uniqueness enforced
- Category relationship enforced
- Clean JSON responses
- No rules violated
