# 🎬 Cinematic Selfie Transformer

Transform your selfie photos into stunning cinematic images with disco lighting effects! This web-based application allows you to create professional-looking cinematic photos with just a few clicks.

## ✨ Features

- **🎨 Disco Lighting Effects**: Choose from 6 vibrant colors (Purple, Blue, Green, Pink, Orange, Red)
- **🌟 Face Enhancement**: Automatically brightens your face while fading surrounding areas
- **🎭 Plain Background**: Creates a cinematic blur effect on the background
- **👕 Clothing Replacement**: Replaces clothing with a plain fancy T-shirt design
- **🎬 Cinematic Effects**: Professional color grading and vignette effects
- **📱 Web-Based**: No installation required - works in any modern browser
- **💾 Download Ready**: Save your transformed photos instantly

## 🚀 Quick Start

### Option 1: Web Application (Recommended)

1. **Start the server**:
   ```bash
   python3 serve_app.py
   ```

2. **Open your browser** and go to:
   ```
   http://localhost:8000
   ```

3. **Upload your selfie** by clicking the upload area or dragging and dropping

4. **Customize your settings**:
   - Choose disco light color
   - Adjust light intensity
   - Set face brightness

5. **Click "Transform Selfie"** and wait for the magic to happen!

6. **Download your result** when complete

### Option 2: Direct File Access

If you prefer to open the HTML file directly:

1. Open `cinematic_selfie_web.html` in your web browser
2. Follow the same steps as above

## 🎯 How to Use

### Step 1: Upload Your Selfie
- Click the upload area or drag & drop your image
- Supported formats: JPG, PNG, GIF
- Maximum file size: 10MB
- For best results, use a clear, well-lit selfie with your face clearly visible

### Step 2: Customize Settings
- **Disco Light Color**: Choose from Purple, Blue, Green, Pink, Orange, or Red
- **Light Intensity**: Adjust how strong the disco lighting effect appears (0.1 - 1.0)
- **Face Brightness**: Control how much your face is brightened (1.0x - 2.0x)

### Step 3: Transform
- Click the "Transform Selfie" button
- Wait for the processing to complete (usually takes 2-3 seconds)
- Preview your cinematic result side-by-side with the original

### Step 4: Download
- Click "Download Result" to save your cinematic selfie
- The image will be saved as `cinematic_selfie.png`

## 🎨 Effects Explained

### Disco Lighting
Creates multiple light sources with radial gradients that simulate disco ball effects. The lights blend naturally with your photo while maintaining visibility.

### Face Enhancement
Uses a radial gradient to brighten the center area (your face) while gradually darkening the surrounding areas, creating a dramatic spotlight effect.

### Cinematic Color Grading
- Enhances contrast for a more dramatic look
- Applies subtle color adjustments for a professional appearance
- Adds a vignette effect to draw focus to the center

### Background Processing
- Blurs and desaturates the background while keeping your face sharp
- Creates a plain, cinematic background effect

## 💡 Tips for Best Results

1. **Use a clear selfie** with good lighting and your face clearly visible
2. **Avoid complex backgrounds** - the app works best with simple backgrounds
3. **Front-facing photos** work best for face detection
4. **Higher resolution images** produce better results
5. **Experiment with different colors** and settings to find your perfect look

## 🔧 Technical Details

### Web Application
- Built with HTML5 Canvas and JavaScript
- No server-side processing - everything happens in your browser
- Uses modern web APIs for image manipulation
- Responsive design works on desktop and mobile

### Python Script (Alternative)
If you prefer a command-line approach, there's also a Python version:
```bash
# Install dependencies
pip install -r requirements.txt

# Transform an image
python cinematic_selfie_transformer.py your_selfie.jpg -c blue -o result.jpg
```

## 🐛 Troubleshooting

### Common Issues

**"No face detected"**
- Make sure your face is clearly visible and well-lit
- Try a different photo with better lighting
- Ensure your face is not too small in the frame

**Poor quality results**
- Use a higher resolution image
- Make sure the image is well-lit
- Try adjusting the light intensity and face brightness settings

**Browser compatibility**
- Use a modern browser (Chrome, Firefox, Safari, Edge)
- Enable JavaScript in your browser
- Try refreshing the page if the app doesn't load

**Server won't start**
- Make sure port 8000 is not in use
- Try a different port: `python3 serve_app.py --port 8080`
- Check that you have Python 3.7+ installed

## 📁 File Structure

```
├── cinematic_selfie_web.html    # Main web application
├── serve_app.py                 # Simple HTTP server
├── cinematic_selfie_transformer.py  # Python version (alternative)
├── requirements.txt             # Python dependencies
├── demo_transform.py            # Demo script for Python version
└── README.md                    # This file
```

## 🤝 Contributing

Feel free to improve the application! Some ideas:
- Add more disco light patterns
- Implement face detection for better results
- Add more clothing options
- Create additional cinematic effects

## 📄 License

This project is open source and available under the MIT License.

---

**Enjoy creating your cinematic selfies! 🎬✨**

*Transform your ordinary selfies into extraordinary cinematic masterpieces with just a few clicks!*
