CONTEXT:
You are working on AssetHub in a MONOREPO setup.
Backend is Laravel 10+, API-only.

All rules in:
- .cursorrules
- docs/CURSOR_CONTEXT.md
must be followed.

This module introduces a READ-ONLY Dashboard API.
It provides high-level insights into the asset system.

GOAL:
Build the Dashboard BACKEND API.

IMPLEMENT:
- DashboardController (read-only)
- Aggregation queries only
- API route in routes/api.php

METRICS TO RETURN:
- total_assets
- available_assets
- assigned_assets
- maintenance_assets
- total_employees
- active_assignments
- recent_assignments (last 5)

RULES:
- NO create/update/delete operations
- NO side effects
- NO state mutation
- Queries must be efficient and readable
- JSON response only

API ENDPOINT:
- GET /api/dashboard

DO NOT:
- Add business logic
- Add caching yet
- Add charts logic
- Add authorization complexity beyond basic protection
- Touch other modules

ACCEPTANCE CRITERIA:
- API returns correct counts
- Recent assignments ordered by assigned_at desc
- Clean JSON structure
- No rules violated
