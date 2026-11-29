# One Wish at CHI

A mobile-first, static browser prototype based on the supplied Figma design.

## Run

Open index.html in your browser. Or, from this folder, run:

    python -m http.server 8000

Then visit http://localhost:8000. On desktop the app stays phone-width; on phones it fills the screen. The on-screen keyboard is your device's native keyboard.

No install, build step, API key, backend, or account is required. The folder is ready for GitHub Pages when you decide to deploy it.

## Implemented

Real wish input with validation, twinkling stars, moving sunburst, animated wand transition, local keyword matching across four demo recommendations, another wish, native sharing / clipboard / text download.

Keyboard-operable controls, labelled form, focus management, status announcements and reduced-motion support are included.

## Demo limitations

All session recommendations and schedule details are illustrative, not the CHI programme. Keywords select demo content; no AI is used. Edit recommendations in app.js. Schedule markup is in index.html.

Fonts use Google Fonts (Pirata One and Source Sans 3); system fallbacks work offline. These are approximations because original font names/files were not provided. Artwork comes from the supplied skyline and tarot images. Decorative shapes and wand use CSS/text, not original SVG exports. No pop sound was supplied.

Wishes remain in browser memory and are not persisted or transmitted. Loading Google Fonts makes external font requests; self-host fonts before claiming a fully offline or third-party-free build.

The source has not been assigned an open-source licence. Choose a licence and verify artwork rights before public submission.
