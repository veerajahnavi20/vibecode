# Luxury Fashion Logo Kit

This kit includes a gold-accent monogram and serif wordmark designed for exclusivity and high-end fashion. Files are vector-based (SVG) and ready for use on clothing labels, product packaging, and store signage.

## Files
- `logo-primary.svg`: Horizontal lockup with monogram medallion, separator, and wordmark
- `logo-monogram.svg`: Standalone monogram medallion
- `logo-wordmark.svg`: Standalone serif wordmark with gold rule

## Quick customization (1–2 minutes)
1. Open the SVG files in your editor (Figma, Illustrator, Inkscape, or a code editor).
2. Update the placeholders:
   - Monogram initial: find the text with `id="MONOGRAM_INITIAL"` (default `N`).
   - Brand name: find the text with `id="BRAND_NAME"` (default `BRAND NAME`).
   - Optional tagline (primary logo): `id="TAGLINE"`.
3. Save. For print vendors, export to PDF or convert text to outlines.

## Fonts
- Designed for a classic serif look using `Cormorant Garamond` (with `Times New Roman`, Didot, Bodoni as fallbacks).
- For guaranteed consistency in print, convert text to outlines:
  - Inkscape: Path → Object to Path (or CLI: `inkscape --export-text-to-path logo-primary.svg --export-filename=logo-primary-outlined.svg`)
  - Illustrator: Type → Create Outlines

## Color
- Gold is rendered with a multi-stop gradient to simulate metallic ink/foil: `#7A5C28 → #B08D57 → #F1E8C0 → #C8A452 → #8B6A2F → #E7D080`.
- Recommended backgrounds:
  - Deep black: `#0B0B0B`
  - Off-white: `#F7F5EF`
- For hot-foil stamping on labels, keep fills as solid shapes (the gradient is visually indicative; the foil vendor uses metallic film).

## Sizing & placement
- Labels: minimum monogram diameter 8 mm; minimum wordmark height 2.8 mm.
- Signage: keep clear space equal to the monogram inner radius around the logo.
- Do not squash/stretch; maintain aspect ratio.

## Variants
- Use `logo-monogram.svg` for small surfaces (zipper pulls, buttons, favicon).
- Use `logo-wordmark.svg` for long horizontal spaces (storefront fascia, web header).
- Use `logo-primary.svg` for most applications that allow both elements.

## Target audience adaptation
- Replace placeholders with your audience focus (e.g., "BRAND NAME" tailored to haute couture, street-luxe, or fine leather goods). The serif styling and gold accents are tuned for a luxury aesthetic across audiences.

## Notes
- Accessibility: SVGs include titles/desc; update these with your brand name.
- If your chosen serif differs, adjust tracking (letter-spacing) to maintain refined spacing (suggested 0.12–0.16em).