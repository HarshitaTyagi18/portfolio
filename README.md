# Harshita Tyagi — Portfolio (HTML/CSS/JS)

Standalone static portfolio. No build step, no framework.

## Files
- `index.html` — markup
- `styles.css` — theme, layout, animations
- `script.js` — typewriter, scroll reveal, count-up, theme toggle, form handler, analytics
- `resume.pdf` — real downloadable resume
- `hero.jpg` — hero image

## Run locally
Just open `index.html` in a browser, OR serve it:
```bash
python3 -m http.server 8080
# then open http://localhost:8080
```

## Deploy
Upload the folder to any static host: Netlify (drag & drop), GitHub Pages, Vercel, Cloudflare Pages, S3, etc.

## Contact form
Uses [FormSubmit](https://formsubmit.co) (no API key needed). The **first** submission triggers a confirmation email to `harshitatya1803@gmail.com` — click the link inside once to activate. All future submissions arrive directly in the inbox.

To change recipient: edit `RECIPIENT` near the bottom of `script.js`.

## Analytics
`trackEvent()` in `script.js` pushes to:
- `window.dataLayer` (Google Tag Manager)
- `window.gtag` (Google Analytics 4)
- `window.plausible` (Plausible)
- `localStorage.portfolio_analytics` (local log of last 100 events)
- `console.log`

Tracked events: `resume_download`, `contact_form_submit`. Add your GA/Plausible snippet in `<head>` of `index.html` to start collecting.
