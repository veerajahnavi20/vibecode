# Company Name — Logo Kit

This folder contains a minimalist, geometric logo system for a tech brand. It uses a cool blue palette and is designed to read crisply in both digital and print.

## Files
- `logo-mark.svg`: Icon-only mark with blue gradient
- `logo-horizontal.svg`: Mark + wordmark lockup (edit the text to your company name)
- `logo-monochrome.svg`: Single-color version using `currentColor`

## Quick start
1. Open `logo-horizontal.svg` and change the text from `Company Name` to your actual name.
2. For dark backgrounds, keep the gradient mark as-is; for the wordmark, use a light color (e.g., `#E5E7EB`).
3. For single-color uses (stamps, laser, embroidery), use `logo-monochrome.svg` and set the color via CSS or your design tool.

## Color palette (cool blues)
- Primary: `#3B82F6`
- Accent: `#0EA5E9`
- Deep: `#1E40AF`

These are embedded as a gradient in `logo-mark.svg` and `logo-horizontal.svg`.

## Clear space and minimum sizes
- Clear space: Keep padding around the logo equal to the height of the inner triangle in the mark.
- Minimum digital sizes:
  - Mark: 24px height
  - Horizontal: 160px width

## Print guidance
- SVG is vector and print-ready. For process printing, export to PDF and convert to CMYK in your layout tool (InDesign, Affinity, Scribus). For spot-color, map the gradient to a duo-tone or pick the Primary blue.

## Export examples (CLI with Inkscape)
```bash
# PNG exports
inkscape /workspace/assets/logo/logo-mark.svg --export-type=png --export-filename=/workspace/assets/logo/exports/logo-mark-1024.png --export-width=1024
inkscape /workspace/assets/logo/logo-horizontal.svg --export-type=png --export-filename=/workspace/assets/logo/exports/logo-horizontal-2048.png --export-width=2048

# PDF for print
inkscape /workspace/assets/logo/logo-mark.svg --export-type=pdf --export-filename=/workspace/assets/logo/exports/logo-mark.pdf
```

> Tip: `logo-monochrome.svg` uses `currentColor`. In HTML/CSS you can color it via `color: #0F172A;` or inline `style="color:#111827"`.

## Do's and don'ts
- Do maintain aspect ratio; don't stretch
- Do keep enough contrast with the background
- Don't add effects or alter the gradient stops without testing legibility

## Licensing
This logo kit is provided as a starting point/template. Replace `Company Name` with your brand and adjust as needed.