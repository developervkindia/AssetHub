CONTEXT:
AssetHub requires a public landing page and protected app routes.
All rules in:
- .cursorrules
- docs/CURSOR_CONTEXT.md
must be followed.

This landing page is the FIRST IMPRESSION.
It must visually communicate:
- Trust
- Speed
- Modern engineering
- Internal product quality

GOAL:
Build a modern, animated landing page and routing structure.

LANDING PAGE REQUIREMENTS (MANDATORY):
- Full-screen hero section
- Gradient or modern color background
- Large headline + short value proposition
- Call-to-action buttons (Login / Get Started)
- Animated elements (subtle, tasteful)
- Card sections with soft shadows
- Icons or illustrations (no stock clutter)
- Smooth scroll and hover effects

ANIMATION RULES:
- Use subtle motion (fade, slide, scale)
- No aggressive animations
- Performance-safe animations only
- Animations enhance clarity, not distract

ROUTING & LAYOUT:
- Public routes:
  - Landing
  - Login
  - Register
- Protected routes:
  - Dashboard
  - Future modules placeholder
- Redirect unauthenticated users to Login
- Redirect authenticated users away from auth pages

LAYOUT RULES:
- Separate layouts:
  - PublicLayout (landing + auth)
  - AppLayout (dashboard shell)
- Consistent spacing and typography
- Clean top navigation on landing page

DO NOT:
- Add backend logic
- Add feature pages yet
- Add complex animations
- Add unnecessary content

ACCEPTANCE CRITERIA:
- Landing page feels premium and modern
- Animations are smooth and subtle
- Navigation and routing are correct
- App immediately feels production-grade
