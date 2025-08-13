# Craft & Create — Accessible Navbar

A responsive, accessible navigation bar for a craft/DIY store. Includes a mega menu, mobile drawer, semantic landmarks, and keyboard support.

## Quick start

- Open `index.html` in a browser.
- Or serve locally:

```bash
cd /workspace/craft-store-navbar
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Accessibility
- Landmarks: `header`, `nav[aria-label="Primary"]`, `main`.
- Skip link to `#main` for keyboard users.
- Mobile menu and mega menu expose `aria-expanded` and trap initial focus on open, close on outside click or Escape.
- Touch targets meet minimum 40px size.

## Customize
- Edit brand colors in `styles.css` `:root`.
- Replace `logo.svg` with your brand mark.
- Update menu links and badges as needed.

## Notes
- No frameworks required. Pure HTML/CSS/JS.
- Keep top-level links to 5–7 for scanability; push depth into the mega menu.