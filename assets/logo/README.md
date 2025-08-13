# Tech Conference Logo Kit

This folder contains a clean, vector-based logo set suitable for web, print, and large-format digital signage. Each logo is an editable SVG with a placeholder name you can change.

## Files
- `logo-primary.svg`: For light backgrounds. Electric-cyan to royal-blue accents; dark wordmark.
- `logo-light.svg`: For dark backgrounds. White wordmark with bright cyan/blue accents.
- `logo-mono.svg`: Single-color, uses `currentColor` so you can recolor via CSS or your design tool.

## Update the conference name
1. Open any SVG in a text editor or vector tool (Figma/Illustrator).
2. Search for `CONFERENCE NAME` and replace it with your event name, e.g. `NEXUS TECH 2025`.
3. Keep it in UPPERCASE for best visual balance.

Font stack: `Montserrat, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`.

Tip: If preparing for print, convert the wordmark to outlines in your design tool to avoid font substitution.

## Colors
- Primary accent gradient: `#00D1FF` → `#0057FF`
- Light accent gradient (for dark backgrounds): `#00E5FF` → `#63A9FF`
- Primary wordmark: `#0A0F1F`
- Monochrome: inherits `currentColor` (default `#111827`)

You can adjust these in the `<defs>` or `fill`/`stroke` attributes inside each SVG.

## Safe area and sizing
- Maintain at least 24px padding around the logo.
- Minimum digital size (wordmark + symbol): 220px width.
- Icon-only usage: crop to the hexagon mark (left symbol); minimum 32px.

## Export guidance
- Web raster exports: PNG @ 1x/2x/3x; WebP for banners.
- Print: Export to PDF/SVG; if exporting to PNG, use 300–600 DPI.
- For CSS inline, you can drop the SVG directly and control color for the mono version via `color: ...`.

## License
Use within your event’s materials. No resale or redistribution as a stand-alone asset.