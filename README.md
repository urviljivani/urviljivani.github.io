# Urvil Jivani

Personal site of Urvil Jivani, Senior Software Engineer at Microsoft.

Live at [urviljivani.github.io](https://urviljivani.github.io).

## Stack

- React 18 and Vite
- Plain CSS with custom properties, no UI or icon libraries
- Geist Sans for all text
- Follows the system light or dark setting

## Run locally

Requires Node 18 or later.

```bash
npm install
npm run dev       # start the dev server
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Editing content

All text, links and photos live in `src/data.js`:

| Export         | What it controls                                  |
| -------------- | ------------------------------------------------- |
| `profile`      | Name, role, about paragraphs, location            |
| `photos`       | The photo row under the name (files in `public/`) |
| `experience`   | Jobs: company, role, period, summary, tags, icon  |
| `projects`     | Projects: name, tagline, summary, tags, icon      |
| `publications` | Papers: title, venue, year, icon                  |
| `socials`      | Links in the Elsewhere section                    |

Icons are named in `src/components/Icons.jsx`. Company logos are drawn in the
text colour, so they appear white in dark mode.

## Project structure

```
public/
  favicon.svg        UJ monogram
  og.png             social preview card (1200 x 630)
  logo-bits.png      BITS Pilani crest, used as a mask
  *.jpg              photos
src/
  App.jsx            page layout: intro, sections, footer
  data.js            all content
  index.css          theme, type and layout
  components/        Section, Item, Icons
  sections/          Experience, Projects, Publications, Elsewhere
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site
and publishes it to GitHub Pages. In the repository settings, set
**Pages > Build and deployment > Source** to **GitHub Actions**.

`vite.config.js` uses `base: './'`, so the same build works at a domain root or
under a subpath.
