# Angela Krystelle Primavera: Portfolio

Personal portfolio of **Angela Krystelle Primavera (Je)**, a BS Computer Science student at Ateneo de Naga University and a remote backend intern at FlyRank AI. It presents my backend and cloud projects, my experience, my skills, and my design work.

Built with plain HTML, CSS and JavaScript. There is no framework and no build step.

> This portfolio was built with AI assistance.

## Features

- **Project carousel.** Each project has its own card with tags, a "View code" button, and collapsible sections (Demo, How it works, What I built, and more). Cards support swipe, drag, arrow buttons, and dots.
- **Architecture diagrams.** Each project has an inline SVG diagram with animated data-flow lines.
- **Homepage cards link to projects.** Clicking a card in the hero jumps to the matching project.
- **Light and dark mode.** It follows the system setting and remembers the visitor's choice.
- **Design works gallery.** A second scrolling row for non-code work.
- **Quality-of-life touches.** A copy-email button with a toast, a "slide to see more" hint, a scroll-spy navbar, and scroll-reveal animations.
- **Accessibility.** Respects `prefers-reduced-motion`. Demo videos pause when off screen.
- **Lightweight.** The demo is a muted looping MP4/WebM video instead of a GIF. Fonts are self-hosted.

## Tech

| Area | Choice |
| --- | --- |
| Markup | HTML5, with inline SVG for diagrams and icons |
| Styling | CSS with custom properties (light and dark themes) |
| Behavior | Vanilla JavaScript (IntersectionObserver, Web Animations API, Clipboard API) |
| Fonts | Inter and Great Vibes, self-hosted from `@fontsource` (SIL Open Font License) |
| Hosting | Any static host |

## Project structure

```
.
├── index.html            page content (all text lives here)
├── css/
│   └── styles.css        all styling; colors and type styles are variables at the top
├── js/
│   ├── main.js           theme toggle, nav, carousel, accordions, demo video, copy email
│   └── theme-init.js     sets light/dark before first paint to avoid a flash
└── assets/
    ├── fonts/            Inter, Great Vibes (woff2) and their licenses
    ├── favicon.svg, favicon-32.png, apple-touch-icon.png
    ├── og-image.png      preview image shown when the link is shared
    ├── angela.jpg                  (add) hero photo
    ├── PRIMAVERA_RESUME.pdf        (add) resume
    ├── taskmanager-demo.png        (add) Task Manager screenshot
    ├── cadence-demo.mp4 / .webm    (add) Cadence screen recording
    └── work-1.jpg ... work-4.jpg   (add) design works
```

Files marked **(add)** are personal media. The page shows a placeholder until each one exists, so nothing breaks if one is missing.

## Run locally

No install is needed. Either open `index.html` in a browser, or serve the folder so paths behave like a real host:

```bash
# from the project folder
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Credits and licenses

- Fonts: [Inter](https://rsms.me/inter/) and [Great Vibes](https://fonts.google.com/specimen/Great+Vibes), both under the SIL Open Font License. The license files are in `assets/fonts/`.
- Design and content: © 2026 Angela Krystelle Primavera. All rights reserved. Please don't reuse my text, photos, or design work without permission.