# Blog browsing and compact header

Added a shared blog explorer to all five listing pages. Search covers titles, descriptions, topics, and article bodies across every published entry, including entries outside the current page. Topic options and counts come from the content collection; no manually maintained category list. Search and topic selection combine, persist in shareable query parameters, and show a live result count. Clearing restores the original page and pagination. Empty results provide a clear recovery action. Static paginated listings remain usable without JavaScript.

Controls reuse the portfolio's borders, typography, icons, colors, and project search treatment. A native topic selector keeps 27 topics manageable on small screens. No dependencies added. Article markup is shared between the static listing and the inert client-side archive.

Reduced desktop navigation from 96px to 72px and made the logo more compact, preserving 44px navigation targets and the existing scroll transition. Mobile navigation retains two rows with tighter spacing.

Verification: production build passed with zero diagnostics; generated-site audit passed 55 pages and 1,575 local links/assets. Browser checks at 1366px, 1024px, and 320px verified search for older Blender posts, combined search/topic filtering, retained filters after reload, no-results recovery, keyboard reset, and cross-page LAFINA results from page two. Clearing restored page two's 7–12 range. Mobile controls stacked without horizontal overflow; desktop sticky header remained 72px and pinned at top after scrolling. Browser error log was empty. No screen reader or physical touch-device testing performed. Changes remain local, with no push or deployment.
