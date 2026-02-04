CONTEXT:
You are building the React frontend for AssetHub.
Assets API already exists.

All rules in:
- .cursorrules
- docs/CURSOR_CONTEXT.md
must be followed.

The Assets UI MUST follow the SAME design system
used for Categories and Employees.

Visual consistency is mandatory.

GOAL:
Build a modern Assets management UI.

SCREENS:
1. Asset List
2. Create Asset
3. Edit Asset
4. Delete Confirmation

FIELDS TO DISPLAY (LIST):
- Asset Name
- Serial Number
- Category
- Condition (badge)
- Status (badge)

FORM FIELDS:
- Asset Name
- Serial Number
- Category (dropdown from API)
- Purchase Type (dropdown: Purchase, Rent) - default: Purchase
- Condition (select)
- Status (select)
- Purchase Date
- Price
- Notes
- Vendor Name (conditional - shown when Purchase Type = Rent, required)
- Vendor Contact (conditional - shown when Purchase Type = Rent, required)
- Vendor Address (conditional - shown when Purchase Type = Rent, required)

DESIGN REQUIREMENTS (MANDATORY):
- Same card-based layout as previous modules
- Soft shadows and rounded corners
- Colored badges for condition and status
- Consistent buttons, spacing, typography
- Smooth hover and transition effects

UX RULES:
- Dropdowns populated from backend
- Loading states consistent with other modules
- Inline validation errors from backend
- Disable submit during API calls
- Clear empty-state messaging
- Vendor fields (name, contact, address) appear/disappear based on Purchase Type selection
- When "Rent" is selected, vendor fields are required and visible
- When "Purchase" is selected, vendor fields are hidden and cleared

TECH RULES:
- Fetch categories from /api/categories
- Fetch assets from /api/assets
- Centralized API helper only
- No duplicated backend logic

DO NOT:
- Add assignment UI
- Add filters or search yet
- Add role-based UI complexity
- Add new visual styles
- Add heavy animations

ACCEPTANCE CRITERIA:
- Assets can be created, edited, deleted
- Category selection works correctly
- Status and condition are clearly visible
- Purchase Type dropdown works correctly
- Vendor fields appear when "Rent" is selected
- Vendor fields are hidden when "Purchase" is selected
- Vendor fields are validated as required when "Rent" is selected
- UI feels consistent with previous modules
- No rules violated
