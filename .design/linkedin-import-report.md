# LinkedIn blog import

## Delivered

Imported the complete available authored post history into **29 blog entries**, with **160 original post images** and five paginated index pages. The available feed ended with “See new posts” after 30 entries. One third-party Google for Developers repost was excluded from authored articles.

Topics include LAFINA, RoutaCagayan, Hack-IT-On, the Kahamili Awards, U-IGNITE, Coral Vision, GitHub activity, Antigravity impressions, GDGoC/Sonder, volunteer literacy work, certifications, scouting, Blender, and Photoshop. Separate updates about the same event remain separate articles and link to related entries where useful. Short captions remain concise photo journals instead of invented long-form retrospectives.

Each article has a stable slug, description, tags, original-post link, cover alternative, source date, and all images from its post. Galleries preserve full images inside bounded frames and link to the local image for closer inspection. Listing previews, a total-entry count, and page counts make the archive navigable. The homepage automatically features the newest entries.

## Provenance and editorial rules

- All content was read from the user's signed-in profile after explicit authorization; no messages, comments, reactions, or profile settings were changed.
- The import records public post content and media only. Private analytics and unrelated feed content are not included in articles.
- `.design/linkedin-import-manifest.json` preserves original wording and image provenance; `.design/linkedin-editorial.json` records the edited copy. Published Markdown is editable normally under `src/content/blog/`.
- Posting timestamps were decoded from the observed timestamp-bearing LinkedIn identifiers. Event dates and creation dates stay in article bodies and are not substituted for posting dates.
- Images are the actual LinkedIn-served renditions, optimized to WebP without cropping or generated replacements. Unmodified downloads are retained privately under the ignored `.design/linkedin-originals/`. Available renditions vary in resolution; the certificate thumbnail is deliberately not enlarged. LinkedIn's celebration GIF is displayed as a static frame.
- Original caption caveats remain, including the archived poster's outdated information. No new metrics, duties, experiences, or event dates were invented.
- The IEEE announcement identifies **first runner-up**. Corrected the earlier first-place claim in the résumé and experience copy. LAFINA's authenticated post confirms **₱100,000**, now shown in the achievement label.

The temporary local intake form was used only to save browser-collected content into the workspace. Its server was stopped and its script removed. No credentials or session cookies were collected.

## Verification

- Import completed with **0 image failures**; all 160 images decoded successfully during optimization. Total public blog media is approximately **6.81 MiB**.
- Production build generated **55 HTML pages**, with **0 errors, 0 warnings, 0 hints**.
- Five publication-policy tests passed.
- Integration test passed with eight temporary posts added alongside the archive: article rendering, pagination, heading anchors, neighbors, RSS, draft exclusion, and future-post exclusion. Fixtures and isolated output were removed.
- Generated-site audit passed **1,575 local links/assets**, image alternatives, unique IDs, main headings, and résumé-source consistency.
- Archive audit verified 29 article routes, 160 image references/files, all source links, five listing pages, and 29 RSS entries. The starter remains an unpublished draft.
- In-app browser: all five listing pages and all 29 articles checked at 320px, each with matching scroll/client widths, expected image counts, a source link, and no broken loaded images. Reviewed desktop previews and the LAFINA gallery; corrected image overflow inside portrait frames. Checked representative original source links for both share and ugcPost URI forms.
- Final frame check: all ten LAFINA gallery images stayed inside their 270px frames at desktop width; mobile containment and tablet listing previews passed. Browser error log was empty. The homepage showed the newest two entries, the corrected IEEE wording, and the confirmed ₱100,000 grant. Viewport override reset; populated blog retained as the deliverable tab.

## Limits and delivery

This is the complete authored history LinkedIn exposed in the available Posts feed, not a claim to recover deleted or unavailable posts. Media is at LinkedIn's available rendition quality, not necessarily the original camera/upload resolution. No screen reader or physical touch device was used.

All changes remain local on `codex/portfolio-studio`. The review destination is `http://127.0.0.1:4321/blog/`. Nothing was pushed or deployed. Future additions use the Markdown publishing guide in `README.md`; this is not a scheduled scraper.
