Product Requirements Document: AssetHub Internal Management System

1. Project Vision and Strategic Objectives

AssetHub is a strategic internal solution designed to bring operational clarity and professional-grade lifecycle tracking to company hardware. Beyond its primary function as a resource management tool, AssetHub serves as a "blueprint" application designed to demonstrate the power of AI-assisted rapid development within a modern Laravel ecosystem. By providing a single source of truth for resource allocation, the system allows the organization to optimize inventory usage, minimize capital loss, and maintain strict accountability from procurement to retirement.

The high-level strategic goals for AssetHub include:

* Centralized Resource Tracking: Establish a comprehensive, searchable registry of all company hardware (Laptops, Monitors, Mobile Devices).
* Lifecycle Transparency: Implement a permanent, immutable audit trail of asset assignments to track usage patterns and employee responsibility.
* Operational Efficiency: Prioritize streamlined CRUD (Create, Read, Update, Delete) operations to minimize administrative overhead for IT departments.
* Rapid Development Benchmark: Demonstrate the speed of modern MVC frameworks by delivering a production-ready system with automated business logic, validation, and testing.

The mandate for "simplicity and clarity" is the project’s North Star. By avoiding over-engineering and focusing on a clean CRUD approach, we ensure high internal adoption and a rapid development cycle that proves utility immediately upon deployment.

This vision requires a clear definition of the users authorized to interact with the system and the scope of their control.

2. User Personas and Permission Architecture

A robust Role-Based Access Control (RBAC) model is essential for maintaining data integrity in an internal tool. By defining explicit boundaries for data modification, we prevent unauthorized changes and ensure that IT workflows remain strictly governed.

Role	Permissions & Responsibilities	Key Restrictions
Admin	Full system ownership. Authorized to create, edit, and delete employees, categories, assets, and assignments.	No restrictions within the AssetHub environment.
IT Staff	Operational inventory management. Authorized to create assets and manage the assignment/unassignment of hardware.	Cannot delete employees, categories, or historical assignment records.
Employee	(Roadmap Item) View-only access to verify currently assigned hardware.	No write permissions; limited to "My Assets" view.

The "Employee" role is excluded from the MVP to maintain a small, demo-friendly footprint, though the architecture must remain extensible to support this view-only state in future iterations. These roles directly govern the following core data entities.

3. Core Functional Requirements: Data Entities

The foundation of AssetHub is a structured relational database that prevents fragmentation and enables precise reporting.

Employee Management

Tracking personnel is the first step in establishing accountability.

* Fields: id, name, email (Unique), department, designation, status (Active/Inactive).
* Strategic Purpose: The "Status" field is critical for offboarding; assets cannot be assigned to inactive personnel, and inactive status triggers a recovery flag for IT.

Asset Category Management

Standardization is required to prevent "data rot" and fragmented naming conventions.

* Fields: id, name, description.
* Strategic Purpose: Descriptions help IT differentiate between similar hardware (e.g., "Field Mobile" vs. "Office Tablet"), ensuring assets are classified correctly for procurement reporting.

Asset Management

The central registry for physical hardware health and location.

* Fields: id, asset_name, serial_number (Unique), category_id (Foreign Key), purchase_date, price, condition (New, Good, Repair, Damaged), status (Available, Assigned, Maintenance), notes.
* Strategic Purpose: The distinction between "Condition" and "Status" allows for proactive procurement. If the status is "Maintenance," the asset is unavailable regardless of its condition.

Data Relationships Summary

To maintain referential integrity, the developer must implement the following Eloquent relationships:

* Category Has-Many Assets: Linked via category_id.
* Employee Has-Many Assignments: Tracks the complete history of an individual's hardware usage.
* Asset Has-Many Assignments: Provides a 360-degree view of every individual who has held a specific device.
* Assignment Belongs-To Employee and Asset: Connects the user and the hardware via employee_id and asset_id.

These entities are governed by a state-machine logic to ensure the inventory remains accurate in real-time.

4. Asset Assignment Logic and Lifecycle Workflow

The assignment logic is the core business value of AssetHub. It transforms a static list of devices into a dynamic audit trail. Developers must implement the following state transition logic:

Assignment State Machine:

1. Initiation & Validation: Before assignment, the system must verify the Asset Status is strictly "Available." Assets in "Assigned" or "Maintenance" status are locked.
2. Assignment Event:
  * Create a new Assignment record.
  * Map employee_id and asset_id.
  * Set assigned_at timestamp.
  * Trigger: Automatically update Asset Status from "Available" to "Assigned."
3. Return Event (Unassignment):
  * Locate the active Assignment record (where asset_id matches and returned_at is NULL).
  * Update the returned_at timestamp.
  * Trigger: Automatically update Asset Status from "Assigned" back to "Available."

The "Assignment History" provides the "why" behind equipment wear and tear. By maintaining these records even after an asset is returned, the IT department can perform long-term lifecycle analysis on hardware durability and employee accountability.

5. Data Integrity and Validation Rules (Non-Negotiable Guardrails)

To ensure the system remains production-ready and free of duplicate data, the following validation matrix must be enforced at the Form Request level:

* Uniqueness Constraints: serial_number (Assets) and email (Employees) must be unique. This prevents the entry of duplicate hardware and ghost personnel.
* Assignment Logic Guardrail: The system must reject any assignment request where the Asset's current status is not "Available." This prevents "double-assigning" a device.
* Required Fields: No record shall be committed without Name, Email, Category, and Serial Number.
* Logic Integrity: Assignment creation requires both a valid employee_id and asset_id.

Once integrity is secured, this data is surfaced via a high-performance dashboard.

6. System Interface and Reporting Requirements

The UI must facilitate rapid decision-making, providing IT managers with an immediate snapshot of hardware health.

Dashboard Specifications & "So What?"

* Total vs. Available Assets: Identifies buffer stock. Low availability triggers immediate procurement workflows.
* Assigned Assets: Measures total utilization across the fleet.
* Assets Under Maintenance: Highlights repair downtime. If high, this metric justifies transitioning to different hardware brands or models.
* Recent Assignments: Provides a real-time log of inventory movement for daily oversight.

Search & Filter Requirements

To ensure IT Staff can locate hardware in seconds, the system must support filtering by:

* Category: (e.g., show only Laptops).
* Status: (e.g., show only Available assets for new hires).
* Employee: (e.g., see everything currently held by John Doe).
* Condition: (e.g., identify all "Damaged" assets for replacement).

UI Standards

The interface will utilize Laravel Blade and Tailwind CSS. Requirements include a clean admin dashboard, paginated tables for large data sets, clear validation error messages, and a fully responsive design for use on mobile devices during warehouse audits.

7. Technical Specifications and Constraints

AssetHub is built on a modern MVC architecture to ensure scalability and ease of deployment.

* Technical Stack: Laravel 10+, MySQL, MVC Architecture.
* Core Implementation: Migrations (with Foreign Keys), Resource Controllers, Form Requests for validation, and Eloquent Models.
* Mandatory Feature Tests:
  1. Test to ensure serial_number uniqueness is enforced.
  2. Test to verify Asset Status shifts from "Available" to "Assigned" upon successful assignment.
  3. Test to ensure "Maintenance" assets cannot be assigned.

Non-Goals (Out of Scope):

* No payment gateways or financial depreciation tracking.
* No multi-factor authentication (MFA) or complex permission hierarchies.
* No third-party API integrations (Slack, Jira, etc.).
* Constraint: Maintain a small, demo-friendly footprint to ensure the application remains clear and readable for AI-assisted demonstrations.

The AssetHub architecture is designed for immediate operational utility while providing a clean, extensible codebase that serves as a gold standard for rapid Laravel development.
