CONTEXT:
You are building the React frontend for AssetHub.
Dashboard API already exists.

All rules in:
- .cursorrules
- docs/CURSOR_CONTEXT.md
must be followed.

The Dashboard UI MUST follow the SAME design system
used across the entire app.

This dashboard is READ-ONLY.

GOAL:
Build a modern, calm, informative Dashboard UI.

SECTIONS TO BUILD:

1. Metric Cards (Top Section)
- Total Assets
- Available Assets
- Assigned Assets
- Maintenance Assets
- Total Employees

2. Recent Activity
- Recent asset assignments (last 5)
- Asset name
- Employee name
- Assigned date
- Status badge

DESIGN REQUIREMENTS (MANDATORY):
- Card-based layout
- Soft shadows and rounded corners
- Clear spacing and typography
- Muted, professional color palette
- Status badges consistent with other modules
- No aggressive animations

UX RULES:
- Loading skeletons or spinners
- Clear empty states
- Responsive grid layout
- Readable at a glance

TECH RULES:
- Fetch data from /api/dashboard
- Centralized API helper only
- No derived calculations in UI
- No write actions anywhere

DO NOT:
- Add buttons that mutate data
- Add inline edits
- Add filters
- Add charts unless data already supports it
- Add new API calls

ACCEPTANCE CRITERIA:
- Dashboard loads correctly
- Metrics are clear and accurate
- Recent activity is readable
- UI feels calm, professional, and trustworthy
- No rules violated
    