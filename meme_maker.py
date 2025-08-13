#!/usr/bin/env python3

import argparse
import os
import sys
import textwrap
from typing import List, Optional, Tuple

from PIL import Image, ImageDraw, ImageFont


def find_font_path() -> Optional[str]:
	possible_paths = [
		"/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
		"/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
		"/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
		"/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
		"/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf",
		"/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf",
		"/usr/share/fonts/truetype/freefont/FreeSansBold.ttf",
		"/usr/share/fonts/truetype/freefont/FreeSans.ttf",
		"/usr/share/fonts/truetype/msttcorefonts/Arial_Bold.ttf",
		"/usr/share/fonts/truetype/msttcorefonts/Arial.ttf",
	]
	for path in possible_paths:
		if os.path.exists(path):
			return path
	return None


def load_font(preferred_size: int) -> ImageFont.FreeTypeFont:
	font_path = find_font_path()
	if font_path:
		return ImageFont.truetype(font_path, preferred_size)
	return ImageFont.load_default()


def resize_and_cover(image: Image.Image, target_width: int, target_height: int) -> Image.Image:
	original_width, original_height = image.size
	image_aspect = original_width / float(original_height)
	target_aspect = target_width / float(target_height)
	if image_aspect > target_aspect:
		new_height = target_height
		new_width = int(new_height * image_aspect)
	else:
		new_width = target_width
		new_height = int(new_width / image_aspect)
	resized = image.resize((new_width, new_height), Image.LANCZOS)
	left = (new_width - target_width) // 2
	top = (new_height - target_height) // 2
	return resized.crop((left, top, left + target_width, top + target_height))


def generate_placeholder_panel(text: str, panel_size: Tuple[int, int]) -> Image.Image:
	width, height = panel_size
	background_color = (230, 233, 239)
	accent_color = (64, 87, 109)
	panel = Image.new("RGB", (width, height), background_color)
	draw = ImageDraw.Draw(panel)
	max_text_width = int(width * 0.9)
	max_text_height = int(height * 0.7)
	font_size = max(18, int(height * 0.08))
	font = load_font(font_size)
	wrapped = wrap_text_to_width(text, font, max_text_width, draw)
	while (estimate_text_block_size(wrapped, font, draw)[1] > max_text_height) and font_size > 16:
		font_size = int(font_size * 0.9)
		font = load_font(font_size)
		wrapped = wrap_text_to_width(text, font, max_text_width, draw)
	block_w, block_h = estimate_text_block_size(wrapped, font, draw)
	cx, cy = width // 2, height // 2
	stroke_width = max(2, int(font_size * 0.08))
	draw_multiline_centered(draw, (cx, cy), wrapped, font, fill=accent_color, stroke_fill=(255, 255, 255), stroke_width=stroke_width, line_spacing_ratio=0.25)
	return panel


def estimate_text_block_size(lines: List[str], font: ImageFont.ImageFont, draw: ImageDraw.ImageDraw, stroke_width: int = 0, line_spacing_ratio: float = 0.25) -> Tuple[int, int]:
	widths = []
	heights = []
	for line in lines:
		bbox = draw.textbbox((0, 0), line, font=font, stroke_width=stroke_width)
		w = bbox[2] - bbox[0]
		h = bbox[3] - bbox[1]
		widths.append(w)
		heights.append(h)
	if not widths:
		return (0, 0)
	line_spacing = int((heights[0]) * line_spacing_ratio)
	total_height = sum(heights) + line_spacing * (len(lines) - 1)
	return (max(widths), total_height)


def wrap_text_to_width(text: str, font: ImageFont.ImageFont, max_width: int, draw: ImageDraw.ImageDraw) -> List[str]:
	words = text.split()
	lines: List[str] = []
	current: List[str] = []
	for word in words:
		test = (" ".join(current + [word])).strip()
		if not test:
			continue
		bbox = draw.textbbox((0, 0), test, font=font)
		if bbox[2] - bbox[0] <= max_width or not current:
			current.append(word)
		else:
			lines.append(" ".join(current))
			current = [word]
	if current:
		lines.append(" ".join(current))
	return lines


def draw_multiline_centered(draw: ImageDraw.ImageDraw, center_xy: Tuple[int, int], lines: List[str], font: ImageFont.ImageFont, fill: Tuple[int, int, int], stroke_fill: Tuple[int, int, int], stroke_width: int, line_spacing_ratio: float = 0.25) -> None:
	cx, cy = center_xy
	line_heights = []
	for line in lines:
		bbox = draw.textbbox((0, 0), line, font=font, stroke_width=stroke_width)
		line_heights.append(bbox[3] - bbox[1])
	if not line_heights:
		return
	line_spacing = int(line_heights[0] * line_spacing_ratio)
	total_height = sum(line_heights) + line_spacing * (len(line_heights) - 1)
	y = cy - total_height // 2
	for idx, line in enumerate(lines):
		text_bbox = draw.textbbox((0, 0), line, font=font, stroke_width=stroke_width)
		line_height = text_bbox[3] - text_bbox[1]
		draw.text((cx, y + line_height // 2), line, font=font, fill=fill, anchor="mm", stroke_width=stroke_width, stroke_fill=stroke_fill, align="center")
		y += line_height + line_spacing


def draw_caption_block(canvas: Image.Image, panel_top_left: Tuple[int, int], panel_size: Tuple[int, int], caption_text: str, position: str = "top") -> None:
	width, height = panel_size
	panel_x, panel_y = panel_top_left
	draw = ImageDraw.Draw(canvas, "RGBA")
	available_width = int(width * 0.92)
	available_height = int(height * 0.34)
	font_size_guess = max(20, int(width * 0.045))
	font = load_font(font_size_guess)
	stroke_width = max(2, int(font_size_guess * 0.08))
	lines = wrap_text_to_width(caption_text, font, available_width, draw)
	block_w, block_h = estimate_text_block_size(lines, font, draw, stroke_width=stroke_width)
	while (block_w > available_width or block_h > available_height) and font_size_guess > 16:
		font_size_guess = int(font_size_guess * 0.9)
		font = load_font(font_size_guess)
		stroke_width = max(2, int(font_size_guess * 0.08))
		lines = wrap_text_to_width(caption_text, font, available_width, draw)
		block_w, block_h = estimate_text_block_size(lines, font, draw, stroke_width=stroke_width)
	if position == "top":
		center_y = panel_y + int(height * 0.14)
	else:
		center_y = panel_y + height - int(height * 0.14)
	center_x = panel_x + width // 2
	padding_x = int(width * 0.02)
	padding_y = int(height * 0.01)
	rect_w = block_w + padding_x * 2
	rect_h = block_h + padding_y * 2
	rect_left = center_x - rect_w // 2
	rect_top = center_y - rect_h // 2
	rect_right = rect_left + rect_w
	rect_bottom = rect_top + rect_h
	overlay_color = (0, 0, 0, 128)
	draw.rectangle([rect_left, rect_top, rect_right, rect_bottom], fill=overlay_color)
	draw_multiline_centered(draw, (center_x, center_y), lines, font, fill=(255, 255, 255), stroke_fill=(0, 0, 0), stroke_width=stroke_width)


def open_image_or_placeholder(path: Optional[str], placeholder_text: str, size: Tuple[int, int]) -> Image.Image:
	if path and os.path.exists(path):
		try:
			img = Image.open(path).convert("RGB")
			return resize_and_cover(img, size[0], size[1])
		except Exception:
			pass
	return generate_placeholder_panel(placeholder_text, size)


def build_meme(top_image_path: Optional[str], bottom_image_path: Optional[str], output_path: str, top_caption: str, bottom_caption: str, width: int = 1200, divider_size: int = 6) -> str:
	panel_height = int(width * 0.6)
	canvas_width = width
	canvas_height = panel_height * 2 + divider_size
	canvas = Image.new("RGB", (canvas_width, canvas_height), (20, 20, 20))
	panel_size = (canvas_width, panel_height)
	top_panel = open_image_or_placeholder(top_image_path, "CAT AT DESK WITH GLASSES\n(placeholder)", panel_size)
	bottom_panel = open_image_or_placeholder(bottom_image_path, "DOG ON COUCH SNORING\n(placeholder)", panel_size)
	canvas.paste(top_panel, (0, 0))
	canvas.paste(bottom_panel, (0, panel_height + divider_size))
	draw = ImageDraw.Draw(canvas)
	draw.rectangle([0, panel_height, canvas_width, panel_height + divider_size], fill=(255, 255, 255))
	draw_caption_block(canvas, (0, 0), panel_size, top_caption, position="top")
	draw_caption_block(canvas, (0, panel_height + divider_size), panel_size, bottom_caption, position="bottom")
	os.makedirs(os.path.dirname(output_path) or ".", exist_ok=True)
	canvas.save(output_path, format="PNG")
	return os.path.abspath(output_path)


def parse_args(argv: Optional[List[str]] = None) -> argparse.Namespace:
	parser = argparse.ArgumentParser(description="Two-panel meme generator")
	parser.add_argument("--top", dest="top_image", type=str, default=None, help="Path to top image (cat at desk). Optional; placeholder used if missing.")
	parser.add_argument("--bottom", dest="bottom_image", type=str, default=None, help="Path to bottom image (dog on couch). Optional; placeholder used if missing.")
	parser.add_argument("--out", dest="output", type=str, default="meme.png", help="Output image path (PNG)")
	parser.add_argument("--width", dest="width", type=int, default=1200, help="Final image width in pixels")
	parser.add_argument("--top-caption", dest="top_caption", type=str, default="Me Googling ‘Why am I tired after sleeping 8 hours?’", help="Top caption text")
	parser.add_argument("--bottom-caption", dest="bottom_caption", type=str, default="Also me: Proceeds to stay up until 3 a.m. watching videos of raccoons.", help="Bottom caption text")
	return parser.parse_args(argv)


def main(argv: Optional[List[str]] = None) -> int:
	args = parse_args(argv)
	final_path = build_meme(
		top_image_path=args.top_image,
		bottom_image_path=args.bottom_image,
		output_path=args.output,
		top_caption=args.top_caption,
		bottom_caption=args.bottom_caption,
		width=args.width,
	)
	print(final_path)
	return 0


if __name__ == "__main__":
	sys.exit(main())