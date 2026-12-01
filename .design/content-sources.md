# Content sources

`cv.json` remains the primary source of personal details, dates, listed technologies, and links. It now includes the user's November 30 corrections: GDGoC IT Lead ended August 2026, Data Science Ambassador began August 2026, and CodeSplit was removed. The original version remains in Git.

Public project READMEs were read on November 30, 2026 to add specific build notes:

- https://github.com/CyberSphinxxx/CodeSplit — editor, previews, persistence, sharing, export.
- https://github.com/CyberSphinxxx/Miru — discovery, HLS player, reader, backend and Firebase.
- https://github.com/SoftEng2025/The-Anonymous-Wall — wall, forum, profiles, auth, reporting, admin dashboard.
- https://github.com/MobileProgramming-USTP/Anisekai — two-screen mobile authentication UI.
- https://github.com/CyberSphinxxx/Albion-Online-Object-Detection — mss screen capture, YOLO, monitor selection, start/stop controls.

Additional repositories reviewed during the refinement:

- https://github.com/LAFINA-AI/lafina-page
- https://github.com/CyberSphinxxx/MinePeak
- https://github.com/CyberSphinxxx/BlockTheSlopWebsite
- https://github.com/CyberSphinxxx/reviewtayo
- https://github.com/CyberSphinxxx/Zoltraak
- https://github.com/CyberSphinxxx/Linkedit
- https://github.com/CyberSphinxxx/Techdle
- https://github.com/CyberSphinxxx/Garden-Game-QoL
- https://github.com/CyberSphinxxx/DailyBread
- https://github.com/CyberSphinxxx/TypeGlow

Techdle's actual repository resolves the duplicate Linkedit URL supplied in the request. TypeGlow's current source is SvelteKit/TypeScript/Firebase/Tailwind; the original résumé stack remains historical in `cv.json`. StudentHub and Coral Vision notes stay within supplied descriptions. Coral Vision is not conflated with the separately mentioned hackathon submersible rover.

## Media

`src/data/project-media.ts` is the per-image provenance registry; public captions disclose the kind of evidence. All displayed product images are real images, converted to local WebP files, without generated UI artwork.

- LAFINA calendar/chat and portrait: public LAFINA website repository assets.
- Daily Bread: actual README product image. CodeSplit and its image were removed at the user's request.
- BlockTheSlop: repository visual baseline screenshot.
- ReviewTayo: the current homepage screenshot attached by the user, replacing the historical dashboard image.
- MinePeak: upstream PeakCraft screenshot included in the repository, explicitly credited as upstream rather than claimed as the adapted prototype's runtime.
- Anisekai: README Figma design board, explicitly labelled design evidence.
- Techdle, TypeGlow, StudentHub: verified public live-site captures obtained with Thum.io's screenshot API and inspected before inclusion. Images are served locally; the portfolio makes no visitor-time screenshot requests.

Blank, loading-only, and broken captures were excluded. Nine projects have real visual evidence; seven have a text cover where a useful verified screenshot was unavailable. Raw research captures are ignored under `.design/source-media/`.

## Editorial limits

MagicGardenBot's request to take down the original automation comes from the user's account in this chat. The public README describes a respectful discussion, removal of AFK automation/game assets, and a proposed QoL rewrite. The portfolio distinguishes that proposal from a released replacement. No quotes, dates, adoption metrics, or private correspondence are invented.

Experience uses original responsibilities plus the user's explicit role/date corrections. SITE's simultaneous roles are grouped; GDGoC's successive roles show progression. The user supplied the 100k LAFINA grant and second place at Summit: U-IGNITE 2025 for Oro Invest Sphere, with announcement links https://lnkd.in/p/gg9Ys5x2 and https://lnkd.in/p/guGywD4i. LinkedIn blocked automated retrieval; no additional amount, currency, award date, or job duties were inferred. Original proficiency values remain historical data but are not displayed as ratings. Blog examples remain unpublished drafts.

Architecture references: [Astro v5 content collections](https://v5.docs.astro.build/en/guides/content-collections/), [Thum.io capture API](https://www.thum.io/documentation/api/url).

## LinkedIn blog import

The user signed in and explicitly authorized importing their posts and original images. The complete available Posts feed contained 30 entries: 29 authored posts and one Google for Developers repost. All 29 authored posts became articles or concise photo-journal entries; the third-party repost was excluded. Fourteen expanded carousels were collected in full. The resulting 160 post images are served locally under `public/blog/` as WebP files; no expired LinkedIn CDN URLs are required at runtime.

`.design/linkedin-import-manifest.json` records each original post URI, original wording, posting timestamp, local image path, media identifier, and original-file hash. Raw browser collection data and unmodified image backups are ignored by Git. LinkedIn post identifiers provide the timestamp used for archive order; dates described in the original prose remain separate event/creation dates. This matters for the 2019 scouting activities, 2020/2021 artwork, the June 2023 TESDA qualification, and later retrospective posts.

The authenticated LAFINA post explicitly confirms **PHP 100,000**. The IEEE post and its announcement graphic say **first runner-up**; the earlier résumé's first-place wording was corrected to match that source. The HTML course post only provided a small certificate thumbnail; it is retained at its available size. The TESDA post's celebration artwork is identified as such. The poster's original outdated-information notice is retained. No new duties, event dates, project metrics, or technical results were invented.

Animation implementation references: [requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame), [prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion).
