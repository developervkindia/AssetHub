CONTEXT:
You are working on AssetHub in a MONOREPO setup.

Backend stack:
- Laravel 10+
- API-only backend
- React frontend
- Authentication via Laravel Breeze (API + React)

All rules in:
- .cursorrules
- docs/CURSOR_CONTEXT.md
must be followed.

GOAL:
Set up backend authentication using Laravel Breeze
configured for API + React usage.

TASKS:
- Install Laravel Breeze
- Configure Breeze for API authentication
- Enable:
  - Login
  - Logout
  - Registration
  - Password reset
- Ensure authentication uses:
  - Laravel Sanctum
- Configure CORS for frontend access

CONSTRAINTS:
- Do NOT generate Blade views
- Do NOT add UI code
- Do NOT customize roles yet
- Do NOT add extra auth features
- Do NOT refactor unrelated backend code

ACCEPTANCE CRITERIA:
- Auth routes exist in backend
- Login/register APIs return JSON
- Sanctum authentication works
- Unauthorized requests return 401
