# Graphic Portrait Composer

This small script composes a high-contrast black-and-white portrait poster with red design accents and layered typography.

## Features
- Converts your portrait to high-contrast B&W with soft-but-dramatic lighting curve
- Red rectangular overlay partially obscuring one eye + red geometric eye frame
- Vertical left-side repeated name text with transparency
- Red Nike swoosh, stylized red "S", and a vertical red divider line
- Bottom-right motto and signature in bold + cursive pairing
- Bottom-left hashtag
- Minimal textured gray background; shallow DoF simulation vignette

## Install
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

## Usage
Place your input portrait at `inputs/portrait.jpg` (prefer a tightly framed head/shoulders shot).

Run:
```bash
python compose.py \
  --input inputs/portrait.jpg \
  --output outputs/poster.png \
  --name "PAUL SOMENDRA" \
  --hashtag "#PAUL" \
  --motto "WORK SMART NOT HARD" \
  --signature_main "GRAPHICS" \
  --nike true
```

Options:
- `--name`: Repeated vertical label on left
- `--hashtag`: Bottom-left tag
- `--motto`: Bottom-right headline (bold red caps)
- `--signature_main`: Cursive-like signature word below "SMART"
- `--nike true|false`: Include red swoosh

Output will be written to `outputs/poster.png`.

## Notes
- If your input isn’t centered/straight, you can pass `--eye_x` and `--eye_y` to guide the red eye rectangle. Values are relative (0..1) across the image width/height.
- The script does not include actual proprietary fonts; it approximates styles using system-safe fonts. You can drop TTFs into `assets/fonts/` and update paths near the top of `compose.py`.
- The included swoosh is a simple bezier approximation, not an official brand asset.