# Organic Brand Logo Pack

This folder contains two editable SVG logos designed for an organic food brand. The aesthetic uses earthy tones, leaf motifs, and a rustic, hand-drawn feel.

## Files
- `logo-badge.svg`: Circular badge, suitable for stickers, seals, and small packaging marks.
- `logo-horizontal.svg`: Horizontal lockup, ideal for headers, labels, and wider applications.

## Quick start: set your brand name
Replace the placeholder text `[BRAND NAME]` with your brand's actual name in both files.

- Open the SVGs in a text editor and replace the text between the tags.
- Or use the command line (example below):

```bash
# Example: set brand name to "Willow & Vine"
sed -i "s/\[BRAND NAME\]/Willow & Vine/g" /workspace/branding/logo-*.svg
```

Tip: If your name is very long, reduce the `font-size` in the `<text>` element or adjust letter-spacing.

## Color palette (hex)
- Leaf: `#2f6b3d`
- Leaf vein: `#254d2f`
- Border/accents: `#8b5e3c`
- Text (dark earthy): `#2f2b24`
- Optional soft cream (background if needed): `#f3efe6`

You can change colors by editing the hex values in the `<style>` blocks of the SVGs.

## Hand-drawn look
A subtle SVG filter (`feTurbulence` + `feDisplacementMap`) adds organic roughness to strokes and shapes. For print-critical workflows, you can remove the `filter="url(#roughen-*)"` attributes to disable this effect.

## Packaging and print tips
- Convert the text to outlines before handing off to printers to avoid font issues (In Illustrator/Inkscape: select text → Convert to curves/outlines).
- Keep at least 10% of the logo size as clear space around it.
- For raster exports: use 300 DPI at final print size. Common sizes: 3000 px width (horizontal), 2000 px width (badge).
- For dark backgrounds, consider inverting text color to a light cream and keeping leaf tones.

## Licensing and fonts
These SVGs reference common system fonts and optional script fonts. For consistent branding, consider picking a specific display font and updating the `font-family` in the `.text` class. If you do not plan to distribute fonts, convert text to outlines before distribution.

## Notes
- These are pure vector files and scale cleanly.
- All elements are grouped for easy tweaking in vector editors.