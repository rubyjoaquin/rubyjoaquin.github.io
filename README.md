# joaquinruby.com

Joaquin Ruby's personal site. Plain HTML, CSS and JavaScript: no framework, no build step, no server code.

## Run it yourself

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## What each file does

| File | Purpose |
| --- | --- |
| `index.html` | Home: headline, "Contact me" icons, degree and experience grid |
| `experience.html` | About, work history, education, skills, code links |
| `ancorato.html` | Ancorato Capital projects and demos |
| `blue-sky.html` | Blue Sky Tax Advisory project |
| `sop-generator.html`, `engagement-letter.html` | Standalone tools, each a single file |
| `blog.html`, `posts.js` | Blog page and its posts |
| `write.html` | Formats a new post to paste into `posts.js` |
| `site.css` | Shared colors, header, buttons and layout |
| `site.js` | Light/dark button |
| `wrangler.jsonc`, `.assetsignore` | Cloudflare settings and the files it should not publish |

## How it works

1. Every page except the two standalone tools loads `site.css`. Change a color there and it changes across those pages. Styles used by one page only stay in that page.
2. The menu is repeated in the `<header>` of each page. To add a page, add its link to each header, and add the page to `sitemap.xml`.
3. `site.js` switches the theme and saves the choice in the visitor's browser. A one-line script in each page's `<head>` applies it before the page draws, so it doesn't flash.
4. The platform check on `ancorato.html` compares two typed values and flags any row that differs. It uses sample numbers and sends nothing anywhere.

## Common edits

- **Job or school:** `experience.html`, then the degree line and experience grid in `index.html`, then the `application/ld+json` line in `index.html` (search engines read it).
- **Email:** search all files for `mailto:`.
- **LinkedIn icon:** in `index.html`, replace `LINKEDIN_URL` and remove the comment markers around that link.
- **Blog post:** open `write.html`, fill it in, paste the result at the top of the list in `posts.js`.

## Secrets

Everything in this repository is public. Never put an API key, password or private token in it. A tool that needs one must call a backend that holds the key. The Cloudflare Web Analytics token in the pages is a public site identifier, not a secret.
