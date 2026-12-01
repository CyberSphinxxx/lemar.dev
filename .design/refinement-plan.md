# Portfolio refinement

## Critique of the first version

- **Hierarchy:** projects appear before personal context. About, skills, and experience have no dedicated destinations, so the navigation does not explain the breadth of the portfolio.
- **About:** an oversized generic statement and a small isolated portrait compete with the actual biography. The original summary repeats the same information, while location and language details are visually disconnected.
- **Skills:** collapsed lists conceal useful evidence. Self-assigned proficiency labels offer no shared definition and add noise. The page does not use the recognizable technology logos already available in the project.
- **Experience:** one row per role repeats the organization, dates, and generic management language. Parallel SITE roles look like separate jobs; progression from GDGoC ambassador to lead is hard to see. Core evidence is hidden by disclosure controls.
- **Projects:** interface illustrations are clearly labelled, but they cannot show the quality of the real products. Add source-backed screenshots and keep honest text-only treatments for retired projects where no screenshot survives.
- **Contact:** a mail link immediately launches an email app and offers no choice of channel.
- **Maintainability:** the homepage owns too much markup; reusable overview/detail components and typed content need to be separated.

## Agreed direction

Keep the working-studio palette, type pairing, ASCII study, and restrained motion. Rebuild the information architecture:

- `/`: hero → about → tools overview → experience timeline overview → blog preview → selected projects at the bottom.
- `/skills/`: visible, categorized technology logos and uses. No ratings or proficiency labels.
- `/experience/`: grouped organization timeline, visible role progression and responsibilities.
- `/projects/`: searchable/filterable index; preserve existing project URLs and add all requested repositories.
- `/projects/[slug]/`: screenshots, overview, build notes, stack, source, status, and project-specific lessons where supplied.
- `/blog/`: genuine empty state now; paginated published entries when posts exist.
- `/blog/[id]/`: validated Markdown entries, draft/future-date filtering, reading time, tags, headings, and previous/next navigation.
- Contact is a shared native dialog offering email and Facebook; direct links remain available without JavaScript.

## Implementation order

1. Verify repository metadata, content, and screenshot provenance. Correct the repeated Techdle link using the owner's actual repository.
2. Add typed shared skill/experience/project data, an original code-native monogram, and a consistent SVG icon system.
3. Extract reusable overview/detail components and recompose the home page.
4. Add dedicated pages, the contact dialog, and blog content architecture with an unpublished example.
5. Replace illustrative project artwork with real repository screenshots or verified live-site captures. Preserve source credits, original proportions, and truthful empty media states.
6. Build, inspect desktop/mobile layouts, exercise modal focus/Escape/restoration, filters, timelines, route links, and blog publication rules.

## Editorial constraints

MagicGardenBot's takedown request comes from the user's account in this chat. The public README describes a respectful discussion, removal of AFK automation/game assets, and a proposed QoL pivot. Distinguish that proposal from released features. Lessons may be framed as takeaways from that documented decision; do not invent correspondence, dates, numbers, or claims about the game developers.

Retain the original `cv.json` as historical résumé data. Add new project content in the typed editorial layer rather than silently rewriting the historical file. Blog examples remain drafts and are excluded from public routes and feeds.
