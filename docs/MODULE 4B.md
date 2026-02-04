CONTEXT:
You are building the React frontend for AssetHub.
Assignments API already exists.

All rules in:
- .cursorrules
- docs/CURSOR_CONTEXT.md
must be followed.

The Assignments UI MUST follow the SAME design system
used for Categories, Employees, and Assets.

This UI should feel controlled and deliberate.

GOAL:
Build a modern Assignments UI for managing asset handovers.

SCREENS:
1. Assignment List (History)
2. Assign Asset
3. Return Asset

ASSIGN FLOW:
- Select Asset (ONLY available assets)
- Select Employee (ONLY active employees)
- Optional remarks
- Confirm action

RETURN FLOW:
- Show active assignment
- Confirm return action
- Optional remarks

LIST VIEW:
- Asset
- Employee
- Assigned At
- Returned At
- Status (Active / Returned)

DESIGN REQUIREMENTS (MANDATORY):
- Same card-based layout and spacing
- Clear status badges
- Confirmation dialogs for assign/return
- Soft shadows, rounded corners
- No inline editing

UX RULES:
- Disable assign button if no valid assets/employees
- Show clear error messages from backend
- Loading states consistent with other modules
- History view is read-only

TECH RULES:
- Fetch assets from /api/assets
- Fetch employees from /api/employees
- Fetch history from /api/assignments
- Centralized API helper only
- No duplicated business logic

DO NOT:
- Allow editing history
- Allow deleting assignments
- Allow manual status override
- Add filters or search yet
- Add different UI styles

ACCEPTANCE CRITERIA:
- Assets can be assigned and returned correctly
- Invalid actions are blocked with clear feedback
- History is always visible and immutable
- UI feels serious and trustworthy
- No rules violated
