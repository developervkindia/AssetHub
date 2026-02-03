# CURSOR_CONTEXT.md
# AssetHub — AI-Assisted Development Context

This document provides **authoritative context** for Cursor.
All code generation must strictly follow this file **AND** the `.cursorrules` file.

If any instruction conflicts:
1. `.cursorrules` wins
2. Then this file
3. Then individual prompts

---

## 1. PRODUCT CONTEXT (READ FIRST)

### What is AssetHub?

AssetHub is an **internal asset management system** used to track company hardware
(laptops, monitors, phones, etc.) across their full lifecycle.

The system provides:
- Centralized asset inventory
- Clear ownership & accountability
- Immutable assignment history
- Real-time asset availability

AssetHub is also a **demonstration project** designed to showcase
**AI-assisted rapid development using Laravel**.

---

### What AssetHub is NOT

- NOT a SaaS product
- NOT multi-tenant
- NOT public-facing
- NOT a financial or depreciation system
- NOT integrated with third-party tools

The system must remain:
- Small
- Clear
- Demo-friendly
- Production-grade in logic

---

## 2. USERS & PERMISSIONS (RBAC)

AssetHub uses **strict role-based access control**.

### Roles

#### Admin
- Full system control
- Manage employees, categories, assets, assignments
- Can delete records where allowed

#### IT Staff
- Operational role
- Can create assets
- Can assign / unassign assets
- Cannot delete historical records

#### Employee (Roadmap)
- View-only access
- Sees assets currently assigned to them
- No write permissions
- Not included in MVP UI

Cursor must **not** expand or alter this role model.

---

## 3. CORE DOMAIN ENTITIES

### Employees
Fields:
- id
- name
- email (unique)
- department
- designation
- status (active / inactive)

Inactive employees cannot receive assets.

---

### Asset Categories
Fields:
- id
- name
- description

Used to standardize asset classification.

---

### Assets
Fields:
- id
- asset_name
- serial_number (unique)
- category_id
- purchase_date
- price
- condition (new, good, repair, damaged)
- status (available, assigned, maintenance)
- notes

Condition ≠ Status.
Status governs assignability.

---

### Assignments (CRITICAL)

Assignments are the **source of truth** for asset history.

Fields:
- id
- asset_id
- employee_id
- assigned_at
- returned_at (nullable)
- remarks

Rules:
- One active assignment per asset
- Active = returned_at IS NULL
- History is immutable

---

## 4. ASSIGNMENT LIFECYCLE (NON-NEGOTIABLE)

### Assignment Flow

1. Validate:
   - Asset status must be `available`
2. Assign:
   - Create Assignment record
   - Set assigned_at
   - Update Asset status → `assigned`
3. Return:
   - Update returned_at
   - Update Asset status → `available`

### Forbidden
- Assigning non-available assets
- Deleting assignment records
- Overwriting history
- Double assignment

---

## 5. VALIDATION & INTEGRITY RULES

Must be enforced via **Form Requests**:

- assets.serial_number → unique
- employees.email → unique
- Required fields must never be null
- Assignment requires valid asset_id & employee_id
- Maintenance assets cannot be assigned

Silent failures are forbidden.

---

## 6. DASHBOARD REQUIREMENTS

Dashboard is **read-only intelligence**, not a control surface.

Must show:
- Total assets
- Assigned assets
- Available assets
- Maintenance assets
- Recent assignment activity

Dashboard must not mutate data.

---

## 7. SEARCH & FILTERING

List views must support filtering by:
- Category
- Status
- Employee
- Condition

All lists must:
- Be paginated
- Be performant
- Avoid client-side business logic

---

## 8. TECHNICAL CONSTITUTION

### Backend
- Laravel 10+
- MVC architecture
- Resource Controllers
- Form Requests
- Eloquent relationships
- MySQL

### Frontend
- Laravel Blade
- Tailwind CSS
- No Blade business logic
- No inline queries
- Responsive layouts

---

## 9. DEFINITION OF DONE

A module is considered **DONE** only when:

- Migration exists
- Model exists
- Controller exists
- Validation exists
- Authorization enforced
- UI wired correctly
- Logic tested (where required)
- No rules violated

---

## 10. DEVELOPMENT PHILOSOPHY

- Simplicity over cleverness
- Explicit over implicit
- Boring is good
- Predictable > optimal
- Demo-safe > feature-rich

---

## 11. HOW TO USE THIS FILE

For every Cursor task:
1. Read this file
2. Read `.cursorrules`
3. Read the specific module prompt
4. Modify only the requested scope
5. Stop after completion

Cursor must **not** auto-continue to the next module.

---

## FINAL NOTE

Cursor is assisting a **human-led build**.
It must execute instructions, not invent direction.

If uncertain:
STOP → ASK → WAIT
