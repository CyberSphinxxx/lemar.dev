# Lemar.dev — working studio

> Initial design record. The implemented refinement is documented in `refinement-plan.md`: About/tools lead the homepage, important sections have dedicated pages, and actual project imagery replaces interface studies.

## Purpose

Help collaborators and employers understand John Lemar Gonzales through his actual projects, technical range, and community leadership. Visitors should be able to understand his work without interacting with decorative elements.

## Directions considered

1. **Project journal:** light editorial pages, large screenshots, quiet typography. Readable but less expressive of the developer's experimental side.
2. **Developer workbench:** a terminal-led interface. Relevant to the work, but too much simulated tooling would make a public portfolio harder to use.
3. **Working studio — selected:** ink-black canvas, warm white typography, vermilion accents, an original ASCII motion study, editorial project previews, and spacious project notes.

## Invariants

- `cv.json` remains the source for identity, contact links, projects, skills, work history, and languages.
- Preserve all eight projects, all six experience entries, existing public URLs, and the portrait.
- Do not invent client results, users, awards, metrics, dates, testimonials, or personal project anecdotes.
- Existing résumé claims remain attributed to the supplied résumé. Avoid amplifying the undated GitHub ranking into a current, verified claim.
- Use Astro and TypeScript, with native CSS and browser APIs. No new animation framework or React runtime is necessary.

## Composition

Home: identity and ASCII study → four selected projects → remaining project index → about and skills → full experience → direct contact.
Project: breadcrumb → title and purpose → illustrative interface study → overview → build notes → stack → source/live links → next project.

## Motion contract

- No loader, scroll hijacking, custom cursor, scrambling body text, hover-only information, or required animation.
- ASCII study runs only while visible, pauses in background tabs, and has a persistent pause control. Reduced motion shows a static frame.
- Buttons press to 0.97; hover applies only to hover-capable devices. Content arrives in a short, one-time sequence and remains readable without JavaScript.
- Native details elements expose deeper experience and skill information.

## Content honesty

Project artwork is explicitly labelled an interface study, not presented as a screenshot. Project writing expands the supplied descriptions into explanatory notes; it does not claim undocumented personal motivations or measured outcomes. The preserved résumé is available as JSON.

## Delivery scope

Build and verify this alternate version in the current repository. Keep the existing production deployment untouched. Local preview is the review destination.
