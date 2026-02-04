CONTEXT:
You are building the React frontend for AssetHub.
Asset Categories API already exists.

All rules in:
- .cursorrules
- docs/CURSOR_CONTEXT.md
must be followed.

This UI must match the MODERN SaaS design language
used in the Landing and Auth pages.

React is UI-only. Backend is the source of truth.

GOAL:
Build a modern, clean Asset Categories UI.

SCREENS:
1. Category List
2. Create Category
3. Edit Category
4. Delete Confirmation

DESIGN REQUIREMENTS (MANDATORY):
- Card-based layout (not plain tables)
- Soft shadows and rounded corners
- Clear spacing and typography
- Subtle hover and transition effects
- Modern button styles
- Consistent color theme with auth pages

UX RULES:
- Loading skeletons or spinners
- Empty state illustration/message
- Inline validation errors
- Disable submit buttons during API calls
- Update UI only after successful API response

TECH RULES:
- All API calls via a centralized api layer
- Handle loading, error, and empty states
- No duplicated validation logic
- No hardcoded URLs scattered across files

DO NOT:
- Add business logic
- Add filters or search
- Add role-based UI complexity
- Add heavy animations
- Refactor unrelated components

ACCEPTANCE CRITERIA:
- Categories can be created, edited, deleted
- UI feels modern and premium
- UX is smooth and intuitive
- Errors are clearly visible
- No rules violated
                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            