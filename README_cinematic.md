# Cinematic Selfie Transformer

Transform your selfie photos into stunning cinematic images with disco lighting effects!

## Features

- **Plain Background**: Automatically blurs and desaturates the background while keeping your face sharp
- **Disco Lighting**: Adds vibrant disco lighting effects in various colors (purple, blue, green, pink, orange, red)
- **Face Enhancement**: Brightens your face and fades surrounding areas for dramatic effect
- **Clothing Replacement**: Replaces your clothing with a plain fancy T-shirt
- **Cinematic Effects**: Applies professional color grading and vignette effects

## Installation

1. Install the required dependencies:
```bash
pip install -r requirements.txt
```

## Usage

### Basic Usage
```bash
python cinematic_selfie_transformer.py your_selfie.jpg
```

### Advanced Usage
```bash
# Specify output file and disco color
python cinematic_selfie_transformer.py your_selfie.jpg -o cinematic_result.jpg -c blue

# Available disco colors: purple, blue, green, pink, orange, red
```

### Examples

```bash
# Transform with purple disco lighting (default)
python cinematic_selfie_transformer.py selfie.jpg

# Transform with blue disco lighting
python cinematic_selfie_transformer.py selfie.jpg -c blue

# Transform with custom output filename
python cinematic_selfie_transformer.py selfie.jpg -o my_cinematic_photo.jpg -c pink
```

## How It Works

1. **Face Detection**: Uses OpenCV's Haar Cascade to detect your face in the image
2. **Background Processing**: Blurs and desaturates everything except your face
3. **Disco Lighting**: Creates multiple light sources with radial gradients
4. **Face Enhancement**: Applies targeted lighting to brighten your face
5. **Clothing Replacement**: Replaces clothing area with a plain T-shirt design
6. **Cinematic Effects**: Applies color grading and vignette for professional look

## Tips for Best Results

- Use a clear, well-lit selfie with your face clearly visible
- Avoid complex backgrounds for better results
- The script works best with front-facing photos
- Higher resolution images will produce better results

## Troubleshooting

- **"No face detected"**: Make sure your face is clearly visible and well-lit
- **Poor quality results**: Try using a higher resolution image
- **Installation issues**: Make sure you have Python 3.7+ and pip installed

## Output

The transformed image will be saved with the prefix "cinematic_" followed by your original filename, or you can specify a custom output path using the `-o` option.

Enjoy your cinematic selfie transformation! 🎬✨