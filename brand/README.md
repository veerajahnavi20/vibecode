# Team Logo Assets

Files:
- `logo-stacked.svg` — primary stacked crest with banner
- `logo-horizontal.svg` — crest + wordmark

Both SVGs use CSS variables for colors and have editable text nodes for the team name and tagline.

## Customize the team name
Default placeholder is `TEAM NAME` and secondary line `ATHLETICS`.

Quick replace (bash):
```bash
TEAM_NAME="Your Team Name"
for f in /workspace/brand/logo-*.svg; do
  sed -i "s/TEAM NAME/${TEAM_NAME}/g" "$f"
  # Optional: change the subline/tagline
  # sed -i "s/ATHLETICS/FOOTBALL CLUB/g" "$f"
done
```

## Adjust colors
Colors are defined at the top of each SVG in a `:root` style block:
```css
:root {
  --primary: #0F2A56;  /* deep navy */
  --secondary: #E11D48; /* crimson */
  --accent: #FDB827;   /* gold */
  --light: #FFFFFF;    /* white */
  --dark: #0B0D12;     /* near-black */
}
```
Change the hex values to fit your palette.

## Export PNGs
Using Inkscape:
```bash
inkscape --export-type=png \
  --export-filename=/workspace/brand/logo-stacked-1024.png \
  --export-width=1024 /workspace/brand/logo-stacked.svg

inkscape --export-type=png \
  --export-filename=/workspace/brand/logo-horizontal-1600.png \
  --export-width=1600 /workspace/brand/logo-horizontal.svg
```

Using librsvg (rsvg-convert):
```bash
rsvg-convert -w 1024 -o /workspace/brand/logo-stacked-1024.png /workspace/brand/logo-stacked.svg
rsvg-convert -w 1600 -o /workspace/brand/logo-horizontal-1600.png /workspace/brand/logo-horizontal.svg
```

## Notes
- Text uses a bold condensed sans stack (Oswald/Impact/Montserrat Black). Swap to your licensed brand font if needed.
- The artwork is pure vector and scales cleanly for uniforms, merch, and promo materials.

## Flatten colors for maximum compatibility
Some renderers (e.g., certain print workflows) may not fully support CSS variables in SVG. To create flattened copies with static hex colors:

```bash
cp /workspace/brand/logo-stacked.svg /workspace/brand/logo-stacked-flat.svg
cp /workspace/brand/logo-horizontal.svg /workspace/brand/logo-horizontal-flat.svg
for f in /workspace/brand/*-flat.svg; do
  sed -i 's/var(--primary)/#0F2A56/g' "$f"
  sed -i 's/var(--secondary)/#E11D48/g' "$f"
  sed -i 's/var(--accent)/#FDB827/g' "$f"
  sed -i 's/var(--light)/#FFFFFF/g' "$f"
  sed -i 's/var(--dark)/#0B0D12/g' "$f"
done
```

Now export the `*-flat.svg` files if your toolchain requires static colors.