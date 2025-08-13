#!/usr/bin/env python3
"""
Demo script for the Cinematic Selfie Transformer
"""

import os
from cinematic_selfie_transformer import CinematicSelfieTransformer

def demo_transform():
    """Demo the transformation with a sample image."""
    
    # Check if we have any sample images
    sample_images = [
        "code/web/public/images/stock/men/1.jpg",
        "code/web/public/images/stock/women/1.jpg",
        "code/web/public/images/cover.jpg"
    ]
    
    input_image = None
    for img_path in sample_images:
        if os.path.exists(img_path):
            input_image = img_path
            break
    
    if not input_image:
        print("❌ No sample images found. Please provide your own selfie image.")
        print("Usage: python cinematic_selfie_transformer.py your_selfie.jpg")
        return
    
    print(f"🎬 Using sample image: {input_image}")
    
    # Create transformer
    transformer = CinematicSelfieTransformer()
    
    # Transform with different disco colors
    disco_colors = ['purple', 'blue', 'pink']
    
    for color in disco_colors:
        output_path = f"demo_cinematic_{color}.jpg"
        print(f"\n🎨 Creating cinematic photo with {color} disco lighting...")
        
        try:
            result_path = transformer.transform_selfie(input_image, output_path, color)
            print(f"✅ Saved: {result_path}")
        except Exception as e:
            print(f"❌ Error with {color} lighting: {e}")
    
    print(f"\n🎉 Demo complete! Check the generated files:")
    for color in disco_colors:
        output_path = f"demo_cinematic_{color}.jpg"
        if os.path.exists(output_path):
            print(f"   - {output_path}")

if __name__ == "__main__":
    demo_transform()