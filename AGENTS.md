# AGENTS.md

This repository contains a beginner-friendly, **static** website project built with:

- **HTML**
- **CSS**
- **Vanilla JavaScript**

No frameworks, no build tools, and no servers are required for production.

---

## Project: Random Image Site (Pixel Roulette)

### Goal

- Display a random image for fun
- Include a simple newsletter email form (placeholder only; no backend yet)

### Image source

- Uses **Picsum Photos** (free public random images, no API key required)

The site loads a random image:

- **When the page loads**
- **When the user clicks** the **NEW IMAGE** button

### Design requirements (implemented)

- **Clean / minimal / bold**
- **Lots of whitespace**
- **White background**, **black text**
- One accent color (“violent red”): `#ff2b2b` used for buttons/hover/highlights

Fonts loaded in `index.html`:

```html
<link href="https://api.fontshare.com/v2/css?f[]=switzer@400&f[]=khand@700&display=swap" rel="stylesheet">
```

- **Headings**: `Khand`
- **Body**: `Switzer`

---

## Folder structure

The project is intentionally kept to three files:

```
random-image-site/
  index.html
  style.css
  script.js
```

---

## How the random image loading works

In `random-image-site/script.js`:

- `getRandomImageUrl()` builds a Picsum URL like:
  - `https://picsum.photos/1200/800?random=<timestamp>`
- The `random=<timestamp>` part uses `Date.now()` as a **cache-buster** so the browser doesn’t reuse a cached image.
- `loadRandomImage()`:
  - adds a **loading state** (spinner + fade)
  - **preloads** the next image with `new Image()`
  - swaps the `<img>` `src` only after the new image is fully loaded

This creates a smoother transition and avoids showing a half-loaded image.

---

## Run locally

You can open `random-image-site/index.html` directly, but a tiny local server is recommended.

### Option A: Live Server (easiest)

1. Install the **Live Server** extension in Cursor/VS Code.
2. Right-click `random-image-site/index.html`
3. Choose **Open with Live Server**

### Option B: Python (if installed)

```bash
cd "random-image-site"
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

---

## Deploy to Vercel (static)

This is a static site (no build step).

1. Push your code to GitHub (recommended), or import the folder into Vercel.
2. In Vercel, create a **New Project** and import the repository.
3. Settings:
   - **Framework Preset**: Other
   - **Build Command**: (leave empty)
   - **Output Directory**: (leave empty)
4. Deploy.

Vercel will serve `index.html` as a static page.

