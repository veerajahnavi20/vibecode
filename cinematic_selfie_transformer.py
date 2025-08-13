#!/usr/bin/env python3
"""
Cinematic Selfie Transformer
Transforms a selfie photo into a cinematic photo with disco lighting effects.
"""

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import argparse
import os
from pathlib import Path

class CinematicSelfieTransformer:
    def __init__(self):
        self.face_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_frontalface_default.xml')
        
    def load_image(self, image_path):
        """Load and preprocess the input image."""
        if not os.path.exists(image_path):
            raise FileNotFoundError(f"Image not found: {image_path}")
        
        # Load image
        image = cv2.imread(image_path)
        if image is None:
            raise ValueError(f"Could not load image: {image_path}")
        
        return image
    
    def detect_face(self, image):
        """Detect face in the image and return face region."""
        gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
        faces = self.face_cascade.detectMultiScale(gray, 1.1, 4)
        
        if len(faces) == 0:
            raise ValueError("No face detected in the image")
        
        # Get the largest face (assuming it's the main subject)
        face_areas = [w * h for (x, y, w, h) in faces]
        largest_face_idx = np.argmax(face_areas)
        x, y, w, h = faces[largest_face_idx]
        
        return (x, y, w, h), gray
    
    def create_plain_background(self, image, face_region):
        """Create a plain background by blurring and desaturating non-face areas."""
        x, y, w, h = face_region
        
        # Create a mask for the face area
        mask = np.zeros(image.shape[:2], dtype=np.uint8)
        cv2.rectangle(mask, (x, y), (x + w, y + h), 255, -1)
        
        # Blur the background
        blurred = cv2.GaussianBlur(image, (51, 51), 0)
        
        # Desaturate the background
        hsv = cv2.cvtColor(blurred, cv2.COLOR_BGR2HSV)
        hsv[:, :, 1] = hsv[:, :, 1] * 0.3  # Reduce saturation
        blurred_desaturated = cv2.cvtColor(hsv, cv2.COLOR_HSV2BGR)
        
        # Blend original face with blurred background
        result = image.copy()
        result = np.where(mask[:, :, np.newaxis] == 255, image, blurred_desaturated)
        
        return result
    
    def create_disco_lighting(self, image, face_region, color='purple'):
        """Apply disco lighting effects to the image."""
        x, y, w, h = face_region
        height, width = image.shape[:2]
        
        # Define disco colors
        disco_colors = {
            'purple': (128, 0, 128),
            'blue': (255, 0, 0),
            'green': (0, 255, 0),
            'pink': (147, 20, 255),
            'orange': (0, 165, 255),
            'red': (0, 0, 255)
        }
        
        base_color = disco_colors.get(color.lower(), disco_colors['purple'])
        
        # Create disco light overlay
        overlay = np.zeros_like(image)
        
        # Create multiple light sources
        light_sources = [
            (width // 4, height // 4),
            (3 * width // 4, height // 4),
            (width // 2, height // 2),
            (width // 4, 3 * height // 4),
            (3 * width // 4, 3 * height // 4)
        ]
        
        for light_x, light_y in light_sources:
            # Create radial gradient for each light source
            for i in range(height):
                for j in range(width):
                    distance = np.sqrt((i - light_y)**2 + (j - light_x)**2)
                    intensity = max(0, 1 - distance / 200)  # Light radius of 200 pixels
                    overlay[i, j] += np.array(base_color) * intensity * 0.3
        
        # Normalize overlay
        overlay = np.clip(overlay, 0, 255).astype(np.uint8)
        
        # Blend with original image
        result = cv2.addWeighted(image, 0.7, overlay, 0.3, 0)
        
        return result
    
    def enhance_face_lighting(self, image, face_region):
        """Enhance lighting on the face and fade surrounding areas."""
        x, y, w, h = face_region
        height, width = image.shape[:2]
        
        # Create a gradient mask centered on the face
        mask = np.zeros((height, width), dtype=np.float32)
        
        # Face center
        face_center_x = x + w // 2
        face_center_y = y + h // 2
        
        # Create radial gradient
        for i in range(height):
            for j in range(width):
                distance = np.sqrt((i - face_center_y)**2 + (j - face_center_x)**2)
                # Strong light near face, fading outward
                intensity = max(0, 1 - distance / (max(w, h) * 2))
                mask[i, j] = intensity
        
        # Apply lighting enhancement
        enhanced = image.copy().astype(np.float32)
        
        # Brighten face area
        face_mask = mask[:, :, np.newaxis]
        enhanced = enhanced * (1 + face_mask * 0.3)  # 30% brightness increase
        
        # Darken surrounding areas
        surrounding_mask = (1 - face_mask) * 0.4  # 40% darkening
        enhanced = enhanced * (1 - surrounding_mask)
        
        return np.clip(enhanced, 0, 255).astype(np.uint8)
    
    def replace_clothing(self, image, face_region):
        """Replace clothing with a plain fancy T-shirt."""
        x, y, w, h = face_region
        height, width = image.shape[:2]
        
        # Estimate clothing area (below face)
        clothing_start_y = y + h
        clothing_end_y = min(height, clothing_start_y + h * 2)  # Extend 2x face height down
        
        # Create a simple T-shirt design
        tshirt_color = (50, 50, 150)  # Dark blue
        
        # Create T-shirt mask (simple rectangle for now)
        tshirt_mask = np.zeros((height, width), dtype=np.uint8)
        cv2.rectangle(tshirt_mask, (0, clothing_start_y), (width, clothing_end_y), 255, -1)
        
        # Apply T-shirt color
        result = image.copy()
        result[tshirt_mask == 255] = tshirt_color
        
        # Add some texture to make it look more realistic
        noise = np.random.randint(0, 30, image.shape, dtype=np.uint8)
        result = cv2.add(result, noise)
        
        return result
    
    def apply_cinematic_effects(self, image):
        """Apply cinematic color grading and effects."""
        # Convert to LAB color space for better color manipulation
        lab = cv2.cvtColor(image, cv2.COLOR_BGR2LAB)
        
        # Enhance contrast
        lab[:, :, 0] = cv2.equalizeHist(lab[:, :, 0])
        
        # Add slight color grading
        lab[:, :, 1] = np.clip(lab[:, :, 1] * 1.1, 0, 255)  # Enhance green channel
        lab[:, :, 2] = np.clip(lab[:, :, 2] * 1.05, 0, 255)  # Slightly enhance red channel
        
        # Convert back to BGR
        result = cv2.cvtColor(lab, cv2.COLOR_LAB2BGR)
        
        # Add slight vignette effect
        height, width = result.shape[:2]
        center_x, center_y = width // 2, height // 2
        
        vignette = np.zeros((height, width), dtype=np.float32)
        for i in range(height):
            for j in range(width):
                distance = np.sqrt((i - center_y)**2 + (j - center_x)**2)
                max_distance = np.sqrt(center_x**2 + center_y**2)
                vignette[i, j] = 1 - (distance / max_distance) * 0.3
        
        vignette = vignette[:, :, np.newaxis]
        result = (result * vignette).astype(np.uint8)
        
        return result
    
    def transform_selfie(self, input_path, output_path, disco_color='purple'):
        """Main transformation function."""
        print(f"Loading image: {input_path}")
        image = self.load_image(input_path)
        
        print("Detecting face...")
        face_region, gray = self.detect_face(image)
        print(f"Face detected at: {face_region}")
        
        print("Creating plain background...")
        image = self.create_plain_background(image, face_region)
        
        print("Applying disco lighting...")
        image = self.create_disco_lighting(image, face_region, disco_color)
        
        print("Enhancing face lighting...")
        image = self.enhance_face_lighting(image, face_region)
        
        print("Replacing clothing...")
        image = self.replace_clothing(image, face_region)
        
        print("Applying cinematic effects...")
        image = self.apply_cinematic_effects(image)
        
        print(f"Saving result to: {output_path}")
        cv2.imwrite(output_path, image)
        
        return output_path

def main():
    parser = argparse.ArgumentParser(description='Transform selfie into cinematic photo with disco lighting')
    parser.add_argument('input_image', help='Path to input selfie image')
    parser.add_argument('-o', '--output', help='Output image path (default: cinematic_selfie.jpg)')
    parser.add_argument('-c', '--color', default='purple', 
                       choices=['purple', 'blue', 'green', 'pink', 'orange', 'red'],
                       help='Disco light color (default: purple)')
    
    args = parser.parse_args()
    
    if not args.output:
        input_path = Path(args.input_image)
        args.output = input_path.parent / f"cinematic_{input_path.stem}.jpg"
    
    transformer = CinematicSelfieTransformer()
    
    try:
        output_path = transformer.transform_selfie(args.input_image, args.output, args.color)
        print(f"✅ Transformation complete! Saved to: {output_path}")
    except Exception as e:
        print(f"❌ Error: {e}")
        return 1
    
    return 0

if __name__ == "__main__":
    exit(main())