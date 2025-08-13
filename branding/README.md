# Bakery Logo Assets

Primary files live in this folder:

- `logo-primary.svg` — Full-color badge for signage, packaging, and digital.
- `logo-monochrome.svg` — One-color badge for stamps, embossing, and single-ink printing.

## Customize the text
- Open the SVG in a vector editor (Figma, Illustrator, Inkscape) or a code editor.
- Change these text nodes:
  - `Your Bakery Name` (top arc)
  - `Sourdough • Croissants • Pies` (bottom arc — replace with your produce names)
- Both files use arced text on `#topArc` and `#bottomArc` paths.

## Color palette
- Buttercream: `#F8E8D0`
- Terracotta: `#C86A39`
- Cocoa brown: `#6B3E2B`
- Pastry gold: `#E3A352`
- Inner cream: `#FFF4E6`

Tip: Keep contrast high for readability on signage. Use the monochrome file for laser/engraving and small applications.

## Exporting
- Inkscape CLI example:
  - Primary PNG (2000px):
    ```bash
    inkscape /workspace/branding/logo-primary.svg --export-type=png --export-filename=/workspace/branding/logo-primary-2000.png --export-width=2000
    ```
  - Monochrome PNG (2000px):
    ```bash
    inkscape /workspace/branding/logo-monochrome.svg --export-type=png --export-filename=/workspace/branding/logo-monochrome-2000.png --export-width=2000
    ```

## Notes
- The script font falls back to system fonts if not available. For production, consider replacing with your licensed brand typeface.
- Curved text stays editable. If sending to a printer that needs outlines, convert text to paths in your editor.