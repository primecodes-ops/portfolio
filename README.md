# Portfolio

Plain HTML, CSS and JavaScript. No framework, no build step. Open `index.html` in a browser to preview it.

## Files

```
index.html          the page content (all text lives here)
css/styles.css      all styling, light and dark themes (colors are variables at the top)
js/main.js          behaviour: theme toggle, nav, carousel, accordions, copy email
js/theme-init.js    tiny script that sets light/dark before the page paints
assets/
  fonts/            Inter and Great Vibes, self-hosted (SIL Open Font License)
  favicon.svg, favicon-32.png, apple-touch-icon.png
  og-image.png      the preview image shown when the link is shared
```

## Add these before you publish

Put these files in `assets/` (the page shows a placeholder until each one exists):

| File | What it is |
| --- | --- |
| `cadence-demo.gif` | short screen recording of Cadence (login, then decade summary) |
| `work-1.jpg` to `work-4.jpg` | design pieces; edit their titles in `index.html` |

## Then edit these spots in `index.html`

1. **Social preview:** replace `YOUR-DOMAIN` in the two `og:` URLs with your real address. They must be absolute or LinkedIn will not show the image. After deploying, paste your link into LinkedIn's Post Inspector to refresh its cache.
2. **"Currently" line:** search for `class="currently"`. Update it whenever it changes.
3. **Top-decade badge:** search for `data-decade=""` and set it, for example `data-decade="2010s"`. The badge stays hidden until you do.
4. **Demo captions:** edit the `<figcaption>` under each demo.

## Deploy

Any static host works: GitHub Pages, Netlify, Vercel, Cloudflare Pages. Upload the folder as it is.

## Theme colors

Change brand colors in `:root` at the top of `css/styles.css`. Dark-mode colors are in `[data-theme="dark"]` right below it.
