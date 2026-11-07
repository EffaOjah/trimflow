# Antigravity Implementation Brief: Rebrand and Refine the Kuttly Platform

## Project instruction

You are working on an existing web application that was previously named
**TrimFlow**. The product name has now officially changed to **Kuttly**.

Your task is to **modify and improve the existing application**, not
rebuild it from scratch. Preserve the working structure, existing
features, routing, integrations and implementation choices wherever they
are sound. First inspect the project, understand what already exists,
and then make deliberate changes guided by the attached **Kuttly Design
Theme Guidelines** document.

The attached design-guidelines PDF is the primary visual reference for
this task. Read it before making UI changes. Follow its colour palette,
typography, layout principles, component guidance, customer marketplace
direction and business-platform direction.

Do not assume that every feature described in the guidelines is already
implemented. This task is primarily a **rebrand and UI/UX refinement of
the existing frontend**. Do not invent backend functionality or present
non-working controls as functional.

------------------------------------------------------------------------

## 1. Product identity and positioning

### Official product name

**Kuttly**

-   Replace all user-facing references to **TrimFlow** with **Kuttly**.
-   Do not rename the product to "Use Kuttly". `usekuttly.com` is a
    possible website domain, not the product name.
-   Update the document title, metadata, navigation, footer,
    logos/wordmarks, page headings, empty states, authentication
    screens, business pages and other visible brand references.
-   Search the project for old names, old taglines and old brand assets.
    Update only relevant brand references; do not blindly replace
    unrelated occurrences in dependencies, generated files or historical
    records.
-   If the old name appears in package names, environment variables,
    database identifiers or deployment configuration, assess the impact
    before changing it. Do not break imports, builds, deployments or
    existing data merely to achieve a global text replacement.
-   Use **Kuttly** consistently in visible UI and user-facing copy.

### Product concept

Kuttly is a two-sided grooming marketplace and business-management
platform.

**Customer experience:** people discover barbershops, explore services
and haircut portfolios, compare ratings and prices, read reviews, and
book appointments.

**Business experience:** barbershop owners and their teams present their
business, manage services and availability, organise bookings, showcase
their work and build customer trust.

The initial launch may focus on barbershops, but the product identity
and underlying UI language should not make future expansion to salons or
other grooming businesses unnecessarily difficult.

### Brand voice

Use language that is: - Clear, friendly and confident. - Modern and
approachable. - Short and action-oriented. - Easy to understand for
Nigerian users. - Free from exaggerated marketing claims and unnecessary
technical jargon.

Suggested brand line: **Find your cut. Find your barber.**

This is a suggested tagline, not a requirement to force it into every
section. Keep the product's actual functionality clear.

------------------------------------------------------------------------

## 2. Mandatory design direction

Use the attached **Kuttly Design Theme Guidelines** as the source of
truth. The intended visual direction is a polished, vibrant, light-theme
SaaS marketplace.

### Colour tokens

Use these proposed tokens consistently. If the existing project already
has a design-token or theme system, update that system instead of
scattering new hard-coded values across components.

  -----------------------------------------------------------------------
  Token                   Value                   Intended use
  ----------------------- ----------------------- -----------------------
  Primary background      `#FFFFFF`               Main page and card
                                                  surfaces

  Deep navy               `#111B35`               Footer, dark CTA
                                                  sections and strong
                                                  surfaces

  Primary blue            `#155EEF`               Primary actions, links
                                                  and active states

  Light blue              `#EFF5FF`               Subtle section
                                                  backgrounds and
                                                  selected states

  Main text               `#17213B`               Headings and important
                                                  text

  Muted text              `#64748B`               Descriptions, metadata
                                                  and helper text

  Borders                 `#E5EAF2`               Dividers, card outlines
                                                  and input borders

  Page tint               `#F7F9FC`               Subtle alternate
                                                  backgrounds
  -----------------------------------------------------------------------

Colour rules: - Keep white as the dominant background. - Use navy for
contrast and occasional dark sections. - Reserve royal blue for
meaningful actions and active states. - Do not make every icon, badge,
card or decorative element blue. - Use semantic colours consistently for
success, warning, pending, error and destructive states. - Never
communicate a booking state using colour alone; include a readable
label.

### Typography

Preferred pairing: - **Manrope** for headings. - **Inter** for body
text, forms, navigation and UI labels.

Use existing font-loading conventions if present. Avoid adding
unnecessary dependencies. If the fonts are already loaded, reuse them.

Typography guidance: - Hero heading: approximately 48--56 px desktop;
34--40 px mobile. - Section heading: approximately 32--38 px desktop;
26--30 px mobile. - Card title: approximately 17--20 px desktop. - Body
text: approximately 15--16 px. - Navigation: approximately 13--14 px
desktop. - Metadata: do not go below 12 px unless there is a compelling
reason.

Use strong, readable weights. Avoid ultra-light text, cramped
line-height and excessive all-caps labels.

### Layout and component style

-   Keep layouts spacious, aligned and consistent.
-   Use a 4 px spacing scale where practical: 4, 8, 12, 16, 24, 32, 48,
    64 and 80 px.
-   Use restrained shadows and subtle borders.
-   Use consistent corner radii, generally 12--18 px for cards.
-   Buttons and inputs must have clear hover, focus, active, disabled
    and loading states where applicable.
-   Avoid making every element a pill.
-   Maintain strong visual hierarchy and generous whitespace.
-   Use real, relevant grooming and barbershop imagery already in the
    project where available. Do not replace suitable existing assets
    with generic imagery without reason.
-   Do not invent real shops, testimonials, reviews, ratings or
    availability. Clearly identify demo content if the existing UI uses
    mock data.

------------------------------------------------------------------------

## 3. First step: inspect before editing

Before changing code:

1.  Inspect the repository structure and identify the frontend
    framework, routing approach, styling system, reusable components and
    existing assets.
2.  Identify all existing routes and determine which belong to the
    customer marketplace and which belong to the business experience.
3.  Run the current application and inspect the existing pages at
    desktop and mobile widths.
4.  Identify existing functionality and distinguish working features
    from visual placeholders.
5.  Locate all visible references to TrimFlow and identify the places
    that need rebranding.
6.  Read the attached Kuttly Design Theme Guidelines completely.
7.  Create a concise implementation plan based on the actual project,
    not an assumed template.

Do not delete or replace existing pages simply because a new structure
might be easier. Preserve useful work and improve it incrementally.

Before major edits, report: - What currently exists. - What needs
changing. - What can be retained. - Any risks or missing information.

Then proceed with the milestones below. Do not stop after producing the
plan unless a genuine blocker requires clarification.

------------------------------------------------------------------------

## 4. Milestones

Complete the work in the following milestones. At the end of each
milestone, summarise what changed, list the files or areas affected, and
report any checks performed. Keep the application runnable throughout.

### Milestone 1 --- Project audit and baseline

**Tasks** - Inspect the project and current routes. - Identify
customer-facing and business-facing experiences. - Identify the current
design system, fonts, colours, components and image assets. - Run the
existing app and check for existing build/runtime errors. - Record
current behaviour that must not regress.

**Acceptance criteria** - There is a clear understanding of the existing
application. - Existing routes and useful functionality are preserved. -
Baseline errors are distinguished from errors introduced by this task. -
A short implementation plan is established.

### Milestone 2 --- Kuttly rebrand

**Tasks** - Replace visible TrimFlow branding with Kuttly. - Update
logos/wordmarks where appropriate, page titles, metadata, navigation,
footer, headings and user-facing copy. - Use the suggested tagline only
where it improves clarity. - Ensure the brand is written consistently as
**Kuttly**. - Check favicon/app icon assets and update them only if
suitable source assets are available. If no logo asset exists, create a
simple text-based wordmark using the existing design approach rather
than inventing a complex logo.

**Acceptance criteria** - No unintended visible TrimFlow branding
remains. - The application consistently identifies itself as Kuttly. -
The domain wording is not confused with the product name. - Rebranding
has not broken routing, imports or deployment configuration.

### Milestone 3 --- Shared visual design system

**Tasks** - Establish or update central colour tokens/CSS
variables/theme configuration. - Apply the Kuttly palette
consistently. - Apply Manrope and Inter using the project's existing
font-loading conventions. - Standardise typography hierarchy, spacing,
card radii, borders, shadows and button styles. - Update shared
navigation, footer, buttons, inputs, cards, badges and other reusable
components. - Ensure accessible contrast and visible focus states.

**Acceptance criteria** - Both customer and business areas look like
parts of one product. - Reusable components follow the same visual
rules. - No inconsistent legacy colour system remains in primary
screens. - Text is readable and hierarchy is clear.

### Milestone 4 --- Customer marketplace refinement

**Tasks** - Refine the existing customer homepage without discarding
useful content. - Make the value proposition immediately understandable:
discover grooming businesses, explore their work and book. - Make search
a prominent and obvious action. - Improve the visual presentation of
featured barbershops, including image, shop name, rating, review count,
location, starting price and a clear next action where that data
exists. - Improve haircut/style portfolio presentation. - Make the
customer journey and calls to action clear. - Keep the experience
discovery-led rather than making it look like a generic corporate SaaS
landing page.

**Acceptance criteria** - A first-time visitor can understand what
Kuttly does within a few seconds. - A customer can identify how to
search or explore businesses. - Shop and style cards are easy to scan. -
Existing links and interactions still work. - No fabricated ratings,
reviews, prices or availability are introduced.

### Milestone 5 --- Business experience refinement

**Tasks** - Refine the existing `/business` experience using the same
Kuttly identity. - Make the value proposition for business owners
clear. - Keep business onboarding and management actions distinct from
customer discovery. - Improve the presentation of business features,
benefits and calls to action. - If an authenticated business dashboard
already exists, apply the shared design system to it without changing
business logic unnecessarily. - Do not claim a feature is available if
it is only planned or not implemented.

**Acceptance criteria** - Business owners understand why they should use
Kuttly. - The business experience is visually consistent with the
marketplace. - Existing business flows and routes remain functional. -
The page does not confuse customers about where to discover and book
shops.

### Milestone 6 --- Responsive and accessibility pass

**Tasks** - Test the main customer and business routes on desktop,
tablet and mobile widths. - Fix overflow, cramped spacing, tiny text,
awkward stacking and broken navigation. - Ensure cards and search
controls adapt to smaller screens. - Ensure buttons and touch targets
are comfortable to use. - Check keyboard navigation, visible focus,
labels and contrast. - Respect reduced-motion preferences if animations
are used.

**Acceptance criteria** - No horizontal overflow on key mobile
screens. - Navigation and primary actions remain accessible. - Text
remains readable without zooming. - Forms and interactive components
remain usable on touch devices.

### Milestone 7 --- Quality assurance and handover

**Tasks** - Run the project's available lint, type-check and build
commands. - Test all modified routes and key interactions. - Check
links, buttons, forms and navigation. - Check browser console and
terminal for errors. - Search once more for unintended visible TrimFlow
references. - Remove dead code or unused styling introduced by this
task, but do not perform unrelated refactors. - Summarise any known
limitations or items that need backend support.

**Acceptance criteria** - The application builds successfully, or any
pre-existing build blocker is clearly documented. - Modified routes
render correctly. - No obvious visual regressions remain. - Existing
functionality is preserved. - A concise handover report is provided.

------------------------------------------------------------------------

## 5. Important implementation constraints

These instructions are mandatory:

1.  **Do not rebuild from scratch.** Modify the existing project.
2.  **Do not change backend APIs, database schemas or authentication
    logic** as part of a visual rebrand unless a specific change is
    necessary and approved.
3.  **Do not remove working functionality** to simplify the UI.
4.  **Do not create fake functionality.** A button must work if it looks
    actionable. If a feature is not implemented, present it honestly or
    leave it out.
5.  **Do not invent business data.** Preserve existing data sources and
    clearly label mock/demo content.
6.  **Do not add large libraries** for simple styling or interactions
    when the current stack can handle them.
7.  **Do not hard-code repeated design values** if the project supports
    central tokens or variables.
8.  **Do not perform unrelated refactoring.**
9.  Preserve environment variables, deployment settings and existing
    integrations unless a change is required and its impact is
    understood.
10. Keep code readable, maintainable and consistent with the project's
    conventions.
11. If an asset is missing, use a tasteful existing fallback or a
    neutral placeholder. Do not use a broken image URL.
12. Do not claim tests passed unless they were actually run.

------------------------------------------------------------------------

## 6. Final handover format

When all milestones are complete, provide:

### Summary

A short overview of the Kuttly rebrand and UI improvements.

### Milestone status

For each milestone, mark it as completed, partially completed or
blocked.

### Routes reviewed

List the customer and business routes tested.

### Files and components changed

List the most important files and explain the changes briefly.

### Verification

Report build, lint, type-check, responsive and interaction checks that
were actually performed.

### Outstanding items

List any work that requires backend support, missing assets, product
decisions or further implementation.

### Before/after notes

Briefly explain the most meaningful improvements to the original UI.

------------------------------------------------------------------------

## Final direction

Make Kuttly feel like a polished, trustworthy grooming marketplace built
for everyday use in Nigeria.

The customer should immediately think:

**"I can find a good barber here and book without stress."**

The business owner should immediately think:

**"This can help me present my shop professionally and manage my
appointments."**

Keep the visual identity light, clean and vibrant: white as the main
canvas, deep navy for structure, royal blue for purposeful actions, and
high-quality grooming photography for personality.

**The official product name is Kuttly. The previous name TrimFlow must
no longer appear in the customer-facing product.**
