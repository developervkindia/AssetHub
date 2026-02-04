CONTEXT:
You are working on AssetHub in a MONOREPO setup.
Backend is Laravel 10+, API-only.

All rules in:
- .cursorrules
- docs/CURSOR_CONTEXT.md
must be followed.

This module introduces Assignments.
Assignments track which employee holds which asset and preserve full history.

GOAL:
Build the Assignments BACKEND API with strict lifecycle rules.

IMPLEMENT:
- Migration: assignments
- Model: Assignment
- API Controller (custom, not simple CRUD)
- FormRequests for validation
- API routes in routes/api.php

FIELDS:
- id
- asset_id (required, foreign key)
- employee_id (required, foreign key)
- assigned_at (timestamp)
- returned_at (nullable timestamp)
- remarks (optional)

CRITICAL RULES (NON-NEGOTIABLE):
- An asset can have ONLY ONE active assignment
- Active assignment = returned_at IS NULL
- Assignment is allowed ONLY if:
  - Asset status = available
  - Employee status = active
- On ASSIGN:
  - Create assignment record
  - Set assigned_at = now()
  - Update asset status → assigned
- On RETURN:
  - Update returned_at = now()
  - Update asset status → available
- Assignment history is IMMUTABLE (no deletes)

API ACTIONS (INTENT-BASED):
- POST   /api/assignments/assign
- POST   /api/assignments/return
- GET    /api/assignments (history)

DO NOT:
- Allow deleting assignments
- Allow updating assigned_at
- Allow double assignment
- Allow assignment of maintenance assets
- Hide failures or auto-correct invalid state

ACCEPTANCE CRITERIA:
- Assignment only works for valid state
- Asset status transitions correctly
- History is preserved
- Invalid actions return clear errors
- No rules violated
