#!/usr/bin/env python3
import argparse
import os
from typing import Tuple, Optional

import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import cv2

# Default canvas size (square for poster aesthetics)
CANVAS_SIZE = (2048, 2048)

# Colors
RED = (230, 20, 20)
BLACK = (0, 0, 0)
WHITE = (255, 255, 255)
GRAY_BG = (28, 28, 28)

# Fonts: update paths as needed; script will fallback to PIL defaults
ASSETS_DIR = os.path.join(os.path.dirname(__file__), 'assets')
FONTS_DIR = os.path.join(ASSETS_DIR, 'fonts')
DEFAULT_BOLD = os.path.join(FONTS_DIR, 'Montserrat-Bold.ttf')
DEFAULT_SEMIBOLD = os.path.join(FONTS_DIR, 'Montserrat-SemiBold.ttf')
DEFAULT_REGULAR = os.path.join(FONTS_DIR, 'Montserrat-Regular.ttf')
DEFAULT_SCRIPT = os.path.join(FONTS_DIR, 'GreatVibes-Regular.ttf')


def load_font(path: str, size: int) -> ImageFont.FreeTypeFont:
	try:
		if os.path.exists(path):
			return ImageFont.truetype(path, size=size)
		return ImageFont.truetype("DejaVuSans.ttf", size=size)
	except Exception:
		return ImageFont.load_default()


def create_textured_gray_background(size: Tuple[int, int]) -> Image.Image:
	w, h = size
	base = Image.new('RGB', size, (40, 40, 40))
	# Create subtle noise texture
	noise = np.random.normal(loc=0.0, scale=12.0, size=(h, w, 1)).astype(np.float32)
	noise = np.repeat(noise, 3, axis=2)
	noise_img = np.clip(np.array(base).astype(np.float32) + noise, 0, 255).astype(np.uint8)
	bg = Image.fromarray(noise_img, mode='RGB')
	bg = bg.filter(ImageFilter.GaussianBlur(radius=1.4))
	return bg


def to_high_contrast_bw(img: Image.Image) -> Image.Image:
	# Convert to grayscale and apply S-curve for contrast, preserve soft highlights
	gray = img.convert('L')
	arr = np.array(gray).astype(np.float32) / 255.0
	# Filmic-like contrast curve
	arr = np.clip(arr, 0, 1)
	arr = 0.85 * (1 / (1 + np.exp(-8 * (arr - 0.5)))) + 0.05
	arr = np.clip(arr, 0, 1)
	bw = (arr * 255).astype(np.uint8)
	return Image.fromarray(bw, mode='L').convert('RGB')


def place_subject_on_canvas(subject: Image.Image, canvas_size: Tuple[int, int]) -> Image.Image:
	# Center and scale subject to fill tall area with some headroom
	canvas_w, canvas_h = canvas_size
	subject = subject.copy()
	# Crop/extend to center based on max side
	subject.thumbnail((int(canvas_w*0.8), int(canvas_h*0.9)), Image.Resampling.LANCZOS)
	placed = Image.new('RGBA', (canvas_w, canvas_h), (0, 0, 0, 0))
	offset = (canvas_w//2 - subject.width//2 + int(canvas_w*0.05), canvas_h//2 - subject.height//2)
	placed.paste(subject, offset, subject if subject.mode == 'RGBA' else None)
	return placed


def simulate_shallow_dof_vignette(img: Image.Image) -> Image.Image:
	# Gentle vignette towards edges
	w, h = img.size

	# Ensure RGBA for consistent alpha handling
	base = img.convert('RGBA')
	y, x = np.ogrid[:h, :w]
	cx, cy = w / 2, h / 2
	norm = np.sqrt((x - cx) ** 2 + (y - cy) ** 2)
	max_dist = np.sqrt(cx ** 2 + cy ** 2)
	mask = 1 - (norm / max_dist)
	mask = np.clip(mask, 0, 1)
	mask = mask ** 2.0
	mask = (mask * 255).astype(np.uint8)
	mask_img = Image.fromarray(mask, mode='L').filter(ImageFilter.GaussianBlur(radius=60))
	black_rgba = Image.new('RGBA', (w, h), (0, 0, 0, 255))
	return Image.composite(base, black_rgba, mask_img)


def draw_vertical_text(draw: ImageDraw.ImageDraw, text: str, position: Tuple[int, int], font: ImageFont.ImageFont, fill: Tuple[int, int, int], spacing: int = 10, alpha: int = 160):
	# Draw text repeated vertically, each on a new line
	x, y = position
	for idx, line in enumerate(text.split("\n")):
		fill_with_alpha = fill + (alpha,)
		draw.text((x, y + idx * (font.size + spacing)), line, font=font, fill=fill_with_alpha)


def draw_vertical_repeated_name(canvas: Image.Image, name: str):
	draw = ImageDraw.Draw(canvas, 'RGBA')
	# Repeat name down the left side
	repeats = 6
	left_margin = int(canvas.width * 0.04)
	font = load_font(DEFAULT_BOLD, size=int(canvas.height * 0.08))
	lines = "\n".join([name for _ in range(repeats)])
	draw_vertical_text(draw, lines, (left_margin, int(canvas.height * 0.05)), font, BLACK, spacing=int(canvas.height * 0.015), alpha=140)


def draw_red_elements(canvas: Image.Image, eye_center: Tuple[int, int], eye_box: Tuple[int, int, int, int]):
	draw = ImageDraw.Draw(canvas, 'RGBA')
	# Red rectangle obscuring one eye
	rect_pad = 6
	left, top, right, bottom = eye_box
	rect = (left - rect_pad, top - rect_pad, right + rect_pad, bottom + rect_pad)
	draw.rectangle(rect, fill=RED + (200,), outline=None)
	# Red geometric frame around the eye rect (thin)
	frame_pad = 24
	frame_rect = (rect[0]-frame_pad, rect[1]-frame_pad, rect[2]+frame_pad, rect[3]+frame_pad)
	draw.rectangle(frame_rect, outline=RED + (220,), width=3)
	# Vertical red divider line left side
	lv_x = int(canvas.width * 0.12)
	draw.line([(lv_x, int(canvas.height*0.06)), (lv_x, int(canvas.height*0.94))], fill=RED + (210,), width=6)
	# Stylized red "S" lower down (simple bezier-ish curve via polygonal approximation)
	sx = int(canvas.width * 0.10)
	sy = int(canvas.height * 0.7)
	size = int(canvas.height * 0.12)
	# Approximate S with two arcs using ellipses
	bbox_top = (sx - size//2, sy - size, sx + size//2, sy)
	bbox_bottom = (sx - size//2, sy, sx + size//2, sy + size)
	draw.arc(bbox_top, start=20, end=200, fill=RED + (230,), width=14)
	draw.arc(bbox_bottom, start=200, end=20, fill=RED + (230,), width=14)


def draw_motto_and_signature(canvas: Image.Image, motto: str, signature_main: str):
	draw = ImageDraw.Draw(canvas, 'RGBA')
	# Bottom-right block
	margin = int(canvas.width * 0.05)
	x = canvas.width - margin
	y = canvas.height - margin
	bold_font = load_font(DEFAULT_BOLD, size=int(canvas.height * 0.05))
	script_font = load_font(DEFAULT_SCRIPT, size=int(canvas.height * 0.035))
	# Headline (bold red caps)
	headline = motto.upper()
	w_headline, h_headline = draw.textbbox((0,0), headline, font=bold_font)[2:]
	draw.text((x - w_headline, y - h_headline), headline, font=bold_font, fill=RED + (240,))
	# "SMART" in smaller cursive below
	smart_word = "SMART"
	w_smart, h_smart = draw.textbbox((0,0), smart_word, font=script_font)[2:]
	draw.text((x - w_smart, y - h_headline + int(h_headline*0.15)), smart_word, font=script_font, fill=RED + (240,))
	# Signature word below
	w_sig, h_sig = draw.textbbox((0,0), signature_main, font=script_font)[2:]
	draw.text((x - w_sig, y - h_headline + int(h_headline*0.55)), signature_main, font=script_font, fill=RED + (220,))


def draw_hashtag(canvas: Image.Image, hashtag: str):
	draw = ImageDraw.Draw(canvas, 'RGBA')
	font = load_font(DEFAULT_SEMIBOLD, size=int(canvas.height * 0.03))
	draw.text((int(canvas.width*0.05), int(canvas.height*0.92)), hashtag, font=font, fill=RED + (230,))


def draw_swoosh(canvas: Image.Image, enabled: bool = True):
	if not enabled:
		return
	draw = ImageDraw.Draw(canvas, 'RGBA')
	# Simple bezier-like swoosh using polylines and ellipse strokes
	cx = int(canvas.width * 0.10)
	cy = int(canvas.height * 0.14)
	w = int(canvas.width * 0.12)
	h = int(canvas.height * 0.05)
	# Thick main curve
	bbox = (cx - w//2, cy - h//2, cx + w//2, cy + h//2)
	draw.arc(bbox, start=210, end=340, fill=RED + (230,), width=18)
	# Tapered tail
	draw.line([(cx + int(w*0.2), cy + int(h*0.05)), (cx + int(w*0.6), cy + int(h*0.18))], fill=RED + (230,), width=8)


def find_eye_region(subject_rgb: Image.Image, eye_hint_xy: Optional[Tuple[float, float]]) -> Tuple[int, int, int, int]:
	# Heuristic: use face-like central area; if hint provided (0..1), anchor around that
	w, h = subject_rgb.size
	if eye_hint_xy is not None:
		x = int(eye_hint_xy[0] * w)
		y = int(eye_hint_xy[1] * h)
		box_w = max(40, int(min(w, h) * 0.18))
		box_h = max(18, int(min(w, h) * 0.08))
		left = max(0, x - box_w//2)
		top = max(0, y - box_h//2)
		return (left, top, min(w, left + box_w), min(h, top + box_h))
	# Fallback: central upper quadrant
	box_w = int(w * 0.32)
	box_h = int(h * 0.12)
	left = w//2 - box_w//2
	top = h//2 - int(box_h*1.2)
	return (left, top, left + box_w, top + box_h)


def add_soft_dramatic_lighting(img_rgb: Image.Image) -> Image.Image:
	# Create a gentle directional light gradient
	w, h = img_rgb.size
	gradient = Image.new('L', (w, h), 0)
	draw = ImageDraw.Draw(gradient)
	for i in range(0, max(w, h), 8):
		opacity = int(np.interp(i, [0, max(w, h)], [200, 0]))
		draw.ellipse((w*0.05 - i, h*0.1 - i, w*0.95 + i, h*0.9 + i), fill=opacity)
	blurred = gradient.filter(ImageFilter.GaussianBlur(radius=120))
	return Image.composite(img_rgb, Image.new('RGB', (w, h), (0, 0, 0)), blurred)


def main():
	parser = argparse.ArgumentParser(description='Compose a stylized B&W portrait poster with red accents.')
	parser.add_argument('--input', required=True, help='Path to input portrait image')
	parser.add_argument('--output', required=True, help='Path to output image (PNG recommended)')
	parser.add_argument('--name', default='PAUL SOMENDRA', help='Name to repeat vertically')
	parser.add_argument('--hashtag', default='#PAUL', help='Bottom-left hashtag')
	parser.add_argument('--motto', default='WORK SMART NOT HARD', help='Bottom-right motto (bold)')
	parser.add_argument('--signature_main', default='GRAPHICS', help='Signature word below SMART')
	parser.add_argument('--eye_x', type=float, default=None, help='Relative eye X (0..1) to place red rectangle')
	parser.add_argument('--eye_y', type=float, default=None, help='Relative eye Y (0..1) to place red rectangle')
	parser.add_argument('--nike', type=str, default='true', help='Include swoosh: true/false')
	args = parser.parse_args()

	os.makedirs(os.path.dirname(args.output), exist_ok=True)

	# Load subject
	subject = Image.open(args.input).convert('RGB')

	# Prep background
	canvas = create_textured_gray_background(CANVAS_SIZE)

	# Subject processing: contrasty B&W, lighting, slight DoF
	bw_subject = to_high_contrast_bw(subject)
	bw_subject = add_soft_dramatic_lighting(bw_subject)
	placed_subject = place_subject_on_canvas(bw_subject, CANVAS_SIZE)
	placed_subject = simulate_shallow_dof_vignette(placed_subject)

	# Composite subject over background
	canvas_rgba = canvas.convert('RGBA')
	canvas_rgba.alpha_composite(placed_subject)

	# Left vertical name block
	draw_vertical_repeated_name(canvas_rgba, args.name)

	# Eye rectangle placement
	eye_hint = None
	if args.eye_x is not None and args.eye_y is not None:
		eye_hint = (float(args.eye_x), float(args.eye_y))
	# Find placement within the composed subject area: approximate using canvas center area
	eye_box = find_eye_region(placed_subject.convert('RGB'), eye_hint)
	eye_center = ((eye_box[0] + eye_box[2]) // 2, (eye_box[1] + eye_box[3]) // 2)

	# Red elements: eye rect + frame, vertical line, stylized S
	draw_red_elements(canvas_rgba, eye_center, eye_box)

	# Optional red swoosh near top left
	nike_enabled = str(args.nike).lower() in ['1', 'true', 'yes', 'y']
	draw_swoosh(canvas_rgba, nike_enabled)

	# Text blocks: motto/signature, hashtag
	draw_motto_and_signature(canvas_rgba, args.motto, args.signature_main)
	draw_hashtag(canvas_rgba, args.hashtag)

	# Final polish: subtle grain
	final_img = canvas_rgba.convert('RGB')
	arr = np.array(final_img).astype(np.int16)
	grain = np.random.normal(0, 4, arr.shape).astype(np.int16)
	arr = np.clip(arr + grain, 0, 255).astype(np.uint8)
	final_img = Image.fromarray(arr, mode='RGB')

	final_img.save(args.output)
	print(f"Saved -> {args.output}")


if __name__ == '__main__':
	main()