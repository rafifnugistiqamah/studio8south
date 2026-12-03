# studio8south

Single-page creative studio website. HTML5, CSS3, vanilla JavaScript only.

## Run locally
Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000` then visit http://localhost:8000.

## Edit
- WhatsApp number and default message: top of `js/script.js` (`WA_NUMBER`, `WA_DEFAULT`) and the `href` values in `index.html`.
- Email: search `nugrohosbusiness@gmail.com` in `index.html` (contact box and footer).
- Colors and fonts: CSS variables at the top of `css/style.css`.
- Portfolio covers are CSS-made placeholders (`.c1`–`.c3`). To use images, put files in `assets/portfolio/` and set them as `background-image` on those classes.

## Forms and demo mode
There is no backend. The inquiry form validates input, then opens WhatsApp with a pre-filled message. Nothing is delivered until the visitor presses send in WhatsApp.

## Content notes
Portfolio projects and testimonials are fictional placeholders. Prices are illustrative.

## Publish on GitHub Pages
1. Create a GitHub repository and upload the contents of this folder (`index.html` at the root).
2. Go to Settings → Pages.
3. Under Source choose "Deploy from a branch", branch `main`, folder `/ (root)`, then Save.
4. Visit `https://<username>.github.io/<repo>/` after a minute.
