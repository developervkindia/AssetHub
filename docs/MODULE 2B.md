CONTEXT:
You are building the React frontend for AssetHub.
Employees API already exists.

All rules in:
- .cursorrules
- docs/CURSOR_CONTEXT.md
must be followed.

The Employees UI MUST follow the SAME design system
used for Asset Categories.

Visual consistency is mandatory.

GOAL:
Build a modern Employees management UI.

SCREENS:
1. Employee List
2. Create Employee
3. Edit Employee
4. Delete Confirmation

FIELDS TO DISPLAY:
- Name
- Email
- Department
- Designation
- Status (Active / Inactive badge)

DESIGN REQUIREMENTS (MANDATORY):
- Reuse same layout, spacing, colors, and components as Categories

UX RULES:
- Loading states consistent with Categories
- Empty state message if no employees
- Inline validation errors
- Disable submit during API calls
- Confirm before delete

TECH RULES:
- Fetch data from /api/employees
- Centralized API helper only
- No duplicated validation logic
- No role-based UI complexity yet

DO NOT:
- Add assignment UI
- Add filters or search yet
- Add advanced permissions
- Add different visual style from Categories
- Add heavy animations

ACCEPTANCE CRITERIA:
- Employees can be created, edited, deleted
- Status is visible and clear
- UI feels identical in quality to Categories
- UX is smooth and predictable
- No rules violated
