# J.J. Music Lab website

A static site with no build step and no dependencies. Open `index.html` in a browser to run it.

## Run it

Double-click `index.html`. Every page works from the file system.

To preview it like a live site, run this from inside the folder:

    python -m http.server 8000

then open http://localhost:8000

## Files

| File | What it does |
| --- | --- |
| `index.html` | All pages and sections. Each page is a `<section class="page">`. |
| `styles.css` | Colours, type and layout. Colours are set in the variables at the top. |
| `script.js` | Theme, navigation, guitar filters, carousel, gallery, enquiry form. |
| `guitars-data.js` | The guitar inventory. Edit this file to change the cards. |
| `assets/` | Photos. |

## Change the guitars

Open `guitars-data.js`. Each guitar is one block with these fields:

- `name`, `type`, `specs`, `price`: shown on the card
- `image`: path such as `"assets/guitar-02-sunburst.jpg"`, or `null` for "Photo coming soon"
- `alt`: a short description of the photo
- `featured`: `true` to show it in the Home carousel
- `inStock`: `false` to show "Enquire for availability"

Save the file and reload the page. There is nothing to build.

## Change the colours

Open `styles.css`. The palette sits at the top in two blocks, `:root` for light mode and `:root[data-theme="dark"]` for dark mode. Change `--accent` to change the highlight colour everywhere.

## Still needed from you

- **Logo.** The original logo file was not in the upload, so the header uses a plain "JJ" mark. Send the logo file and it will replace the mark.
- **Class and student photos.** Send the photos you want in the Gallery. Each photo goes in `assets/` and is added to the gallery list in `index.html`.
- **Hero image.** The original hero used a storefront photo that was not in the upload. Send it, or any class photo you prefer, and it will replace the current hero picture.
- **Opening hours.** Not provided, so not shown.

## Publish it free

GitHub Pages or Vercel will host this folder unchanged. Upload the folder as a repository, then turn on Pages (Settings, then Pages, then deploy from the main branch), or import the repository into Vercel.
