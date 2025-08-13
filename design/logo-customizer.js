/**
 * Real Estate Logo Customizer
 * Provides functionality to customize and export the logo
 */

class LogoCustomizer {
    constructor() {
        this.defaultColors = {
            primary: '#2c3e50',
            secondary: '#34495e',
            accent: '#3498db',
            light: '#ecf0f1',
            gray: '#7f8c8d'
        };
        
        this.currentColors = { ...this.defaultColors };
        this.companyName = 'Prestige Properties';
        this.tagline = 'Excellence in Real Estate';
    }

    /**
     * Update company name and tagline
     */
    updateText(companyName, tagline = 'Excellence in Real Estate') {
        this.companyName = companyName;
        this.tagline = tagline;
        
        // Update HTML elements if they exist
        const companyElements = document.querySelectorAll('.company-name');
        const taglineElements = document.querySelectorAll('.tagline');
        
        companyElements.forEach(el => el.textContent = companyName);
        taglineElements.forEach(el => el.textContent = tagline);
        
        // Update SVG if it exists
        this.updateSVG();
    }

    /**
     * Update color scheme
     */
    updateColors(colors) {
        this.currentColors = { ...this.currentColors, ...colors };
        
        // Update CSS custom properties
        document.documentElement.style.setProperty('--primary-color', this.currentColors.primary);
        document.documentElement.style.setProperty('--secondary-color', this.currentColors.secondary);
        document.documentElement.style.setProperty('--accent-color', this.currentColors.accent);
        document.documentElement.style.setProperty('--light-color', this.currentColors.light);
        document.documentElement.style.setProperty('--gray-color', this.currentColors.gray);
        
        // Update SVG
        this.updateSVG();
    }

    /**
     * Update SVG logo
     */
    updateSVG() {
        const svg = document.querySelector('svg');
        if (!svg) return;

        // Update gradient colors
        const gradient = svg.querySelector('#logoGradient');
        if (gradient) {
            gradient.querySelector('stop:first-child').setAttribute('stop-color', this.currentColors.primary);
            gradient.querySelector('stop:last-child').setAttribute('stop-color', this.currentColors.secondary);
        }

        // Update house icon colors
        const houseRoof = svg.querySelector('path[fill="#ecf0f1"]');
        const houseBody = svg.querySelector('rect[fill="#ecf0f1"]');
        const houseDoor = svg.querySelector('rect[fill="#34495e"]');
        const houseWindow = svg.querySelector('circle[fill="#3498db"]');

        if (houseRoof) houseRoof.setAttribute('fill', this.currentColors.light);
        if (houseBody) houseBody.setAttribute('fill', this.currentColors.light);
        if (houseDoor) houseDoor.setAttribute('fill', this.currentColors.secondary);
        if (houseWindow) houseWindow.setAttribute('fill', this.currentColors.accent);

        // Update text colors
        const companyText = svg.querySelector('text[font-family="Playfair Display, serif"]');
        const taglineText = svg.querySelector('text[font-family="Inter, sans-serif"]');

        if (companyText) companyText.setAttribute('fill', this.currentColors.light);
        if (taglineText) taglineText.setAttribute('fill', this.currentColors.gray);

        // Update text content
        if (companyText) companyText.textContent = this.companyName;
        if (taglineText) taglineText.textContent = this.tagline;
    }

    /**
     * Export logo as SVG
     */
    exportSVG() {
        const svg = document.querySelector('svg');
        if (!svg) return null;

        const svgData = new XMLSerializer().serializeToString(svg);
        const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const svgUrl = URL.createObjectURL(svgBlob);

        const downloadLink = document.createElement('a');
        downloadLink.href = svgUrl;
        downloadLink.download = `${this.companyName.replace(/\s+/g, '-')}-logo.svg`;
        downloadLink.click();

        URL.revokeObjectURL(svgUrl);
    }

    /**
     * Export logo as PNG
     */
    exportPNG(width = 300, height = 120) {
        const svg = document.querySelector('svg');
        if (!svg) return null;

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = width;
        canvas.height = height;

        const svgData = new XMLSerializer().serializeToString(svg);
        const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
        const svgUrl = URL.createObjectURL(svgBlob);

        const img = new Image();
        img.onload = () => {
            ctx.drawImage(img, 0, 0, width, height);
            
            canvas.toBlob((blob) => {
                const url = URL.createObjectURL(blob);
                const downloadLink = document.createElement('a');
                downloadLink.href = url;
                downloadLink.download = `${this.companyName.replace(/\s+/g, '-')}-logo-${width}x${height}.png`;
                downloadLink.click();
                
                URL.revokeObjectURL(url);
            });
        };
        img.src = svgUrl;
    }

    /**
     * Generate CSS for logo implementation
     */
    generateCSS() {
        return `
/* Logo CSS Implementation */
.logo {
    position: relative;
    width: 300px;
    height: 120px;
    background: linear-gradient(135deg, ${this.currentColors.primary} 0%, ${this.currentColors.secondary} 100%);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 20px 40px rgba(44, 62, 80, 0.15);
    overflow: hidden;
}

.company-name {
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    font-weight: 700;
    color: ${this.currentColors.light};
    letter-spacing: 1px;
}

.tagline {
    font-family: 'Inter', sans-serif;
    font-size: 12px;
    font-weight: 300;
    color: ${this.currentColors.gray};
    letter-spacing: 2px;
    text-transform: uppercase;
}

/* Color variables */
:root {
    --primary-color: ${this.currentColors.primary};
    --secondary-color: ${this.currentColors.secondary};
    --accent-color: ${this.currentColors.accent};
    --light-color: ${this.currentColors.light};
    --gray-color: ${this.currentColors.gray};
}
        `;
    }

    /**
     * Apply preset color schemes
     */
    applyPreset(presetName) {
        const presets = {
            'classic': {
                primary: '#2c3e50',
                secondary: '#34495e',
                accent: '#3498db',
                light: '#ecf0f1',
                gray: '#7f8c8d'
            },
            'luxury': {
                primary: '#1a1a1a',
                secondary: '#2d2d2d',
                accent: '#d4af37',
                light: '#f5f5f5',
                gray: '#999999'
            },
            'modern': {
                primary: '#2c3e50',
                secondary: '#34495e',
                accent: '#e74c3c',
                light: '#ffffff',
                gray: '#95a5a6'
            },
            'coastal': {
                primary: '#34495e',
                secondary: '#2c3e50',
                accent: '#3498db',
                light: '#ecf0f1',
                gray: '#7f8c8d'
            }
        };

        if (presets[presetName]) {
            this.updateColors(presets[presetName]);
        }
    }

    /**
     * Initialize the customizer
     */
    init() {
        // Add CSS custom properties
        const style = document.createElement('style');
        style.textContent = `
            :root {
                --primary-color: ${this.currentColors.primary};
                --secondary-color: ${this.currentColors.secondary};
                --accent-color: ${this.currentColors.accent};
                --light-color: ${this.currentColors.light};
                --gray-color: ${this.currentColors.gray};
            }
        `;
        document.head.appendChild(style);

        // Add export buttons if they don't exist
        if (!document.querySelector('.export-buttons')) {
            const exportContainer = document.createElement('div');
            exportContainer.className = 'export-buttons';
            exportContainer.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                display: flex;
                gap: 10px;
                z-index: 1000;
            `;

            const exportSVGBtn = document.createElement('button');
            exportSVGBtn.textContent = 'Export SVG';
            exportSVGBtn.onclick = () => this.exportSVG();

            const exportPNGBtn = document.createElement('button');
            exportPNGBtn.textContent = 'Export PNG';
            exportPNGBtn.onclick = () => this.exportPNG();

            const generateCSSBtn = document.createElement('button');
            generateCSSBtn.textContent = 'Generate CSS';
            generateCSSBtn.onclick = () => {
                const css = this.generateCSS();
                const textarea = document.createElement('textarea');
                textarea.value = css;
                textarea.style.cssText = 'position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 500px; height: 400px; z-index: 1001;';
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
                alert('CSS copied to clipboard!');
            };

            [exportSVGBtn, exportPNGBtn, generateCSSBtn].forEach(btn => {
                btn.style.cssText = `
                    padding: 8px 16px;
                    background: #2c3e50;
                    color: white;
                    border: none;
                    border-radius: 4px;
                    cursor: pointer;
                    font-family: 'Inter', sans-serif;
                    font-size: 12px;
                `;
                exportContainer.appendChild(btn);
            });

            document.body.appendChild(exportContainer);
        }
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.logoCustomizer = new LogoCustomizer();
    window.logoCustomizer.init();
});

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = LogoCustomizer;
}