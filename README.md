# Riya Fashion Influencer Portfolio

A premium static multi-page fashion portfolio built with HTML5, Tailwind CSS CDN, custom CSS, and vanilla JavaScript.

## Project files

- `index.html` — homepage
- `about.html` — profile and brand narrative
- `fashion.html` — fashion category editorial
- `gallery.html` — filterable gallery and lightbox
- `collaborations.html` — brand services and process
- `media-kit.html` — printable brand media kit
- `contact.html` — validated frontend enquiry form
- `assets/css/style.css` — shared responsive and editorial styles
- `assets/js/main.js` — navigation, footer, reveal, and back-to-top behavior
- `assets/js/gallery.js` — gallery data, filtering, and lightbox
- `assets/js/contact.js` — frontend form validation
- `assets/js/animations.js` — motion setup
- `robots.txt` and `sitemap.xml` — SEO support

## Images

The original Riya images remain in the project root: `r:\demo\riya`. The website references these original files directly, rather than deleting or duplicating them.

The main image folder location is therefore:

`r:\demo\riya`

## Run locally

From VS Code, open the project folder and use Live Server, or run:

```powershell
cd r:\demo\riya
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Information still to add

Update `RIYA_CONFIG` in `assets/js/main.js`:

- Real Instagram profile URL
- Email address
- Phone / WhatsApp number

Also update the contact page placeholders and the media-kit audience statistics. The contact form is frontend-only and does not send messages until connected to a backend or form service.

Replace `https://example.com/` in the canonical, sitemap, robots and Open Graph URLs after deployment.
# Riya
