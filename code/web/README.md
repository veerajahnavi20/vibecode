# Modern Website Layout System

A comprehensive collection of modern, responsive website layouts built with React and styled-jsx. This system provides five specialized layouts designed for different use cases, each optimized for specific goals and user experiences.

## 🎯 Layout Overview

### 1. **CTA Optimized Layout** (`CTAOptimizedLayout`)
**Purpose**: Maximize conversions and encourage user clicks
- **Features**:
  - Hero section with prominent call-to-action buttons
  - Floating CTA button for persistent engagement
  - Feature cards with hover effects
  - Gradient backgrounds and modern typography
  - Mobile-responsive design

**Best for**: Landing pages, product launches, conversion-focused pages

### 2. **Long Form Content Layout** (`LongFormLayout`)
**Purpose**: Keep readers engaged with lengthy content
- **Features**:
  - Reading progress indicator
  - Optimized typography and spacing
  - Table of contents with anchor links
  - Highlight boxes for key information
  - Code blocks and blockquotes styling
  - Author information and reading time

**Best for**: Blog posts, documentation, articles, guides

### 3. **E-commerce Layout** (`EcommerceLayout`)
**Purpose**: Showcase products and encourage sales
- **Features**:
  - Product grid with filtering and sorting
  - Product cards with ratings, prices, and badges
  - Quick view overlays
  - Search functionality
  - Category filters
  - Shopping cart integration ready

**Best for**: Online stores, product catalogs, marketplaces

### 4. **Contact Layout** (`ContactLayout`)
**Purpose**: Facilitate communication and social engagement
- **Features**:
  - Contact form with validation
  - Contact information display
  - Social media integration
  - Map placeholder
  - Responsive form design
  - Success/error handling

**Best for**: Contact pages, about pages, business websites

### 5. **Portfolio Grid Layout** (`PortfolioGridLayout`)
**Purpose**: Showcase projects and creative work
- **Features**:
  - Filterable project grid
  - Project modals with detailed information
  - Category filtering
  - Project statistics
  - Hover effects and animations
  - External links to live projects

**Best for**: Portfolio websites, agency showcases, creative professionals

## 🚀 Getting Started

### Installation

```bash
cd code/web
npm install
npm start
```

### Basic Usage

```jsx
import CTAOptimizedLayout from './components/Layouts/CTAOptimizedLayout';

const MyPage = () => {
  const primaryCTA = {
    text: 'Get Started',
    href: '/signup',
    onClick: () => console.log('CTA clicked')
  };

  return (
    <CTAOptimizedLayout
      heroTitle="Transform Your Business"
      heroSubtitle="Join thousands of successful companies"
      primaryCTA={primaryCTA}
    >
      <div className="feature-card">
        <div className="feature-icon">🚀</div>
        <h3>Fast Performance</h3>
        <p>Lightning-fast loading times</p>
      </div>
    </CTAOptimizedLayout>
  );
};
```

## 📋 Layout-Specific Props

### CTAOptimizedLayout Props
```jsx
{
  heroTitle: string,           // Main headline
  heroSubtitle: string,        // Supporting text
  primaryCTA: {               // Primary call-to-action
    text: string,
    href: string,
    onClick: function
  },
  secondaryCTA: {             // Secondary call-to-action
    text: string,
    href: string
  },
  children: ReactNode         // Feature cards content
}
```

### LongFormLayout Props
```jsx
{
  title: string,              // Article title
  subtitle: string,           // Article subtitle
  author: string,             // Author name
  readTime: number,           // Reading time in minutes
  publishDate: string,        // Publication date
  children: ReactNode         // Article content
}
```

### EcommerceLayout Props
```jsx
{
  products: Array,            // Product data array
  categoryTitle: string,      // Page title
  categoryDescription: string, // Page description
  children: ReactNode         // Additional content
}
```

### ContactLayout Props
```jsx
{
  contactInfo: {              // Contact information
    address: string,
    phone: string,
    email: string,
    hours: string
  },
  socialLinks: Array,         // Social media links
  children: ReactNode         // Additional content
}
```

### PortfolioGridLayout Props
```jsx
{
  portfolioItems: Array,      // Portfolio projects
  categories: Array,          // Filter categories
  children: ReactNode         // Additional content
}
```

## 🎨 Customization

### Styling
All layouts use styled-jsx for scoped styling. You can customize the appearance by modifying the CSS within each component:

```jsx
<style jsx>{`
  .custom-class {
    background: linear-gradient(45deg, #your-color, #your-color);
    /* Add your custom styles */
  }
`}</style>
```

### Theming
The layouts use a consistent color palette that can be easily modified:

```css
/* Primary colors */
--primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
--accent-color: #ff6b6b;
--text-primary: #2d3748;
--text-secondary: #718096;
```

## 📱 Responsive Design

All layouts are fully responsive and include:
- Mobile-first design approach
- Flexible grid systems
- Touch-friendly interactions
- Optimized typography scaling
- Adaptive navigation

## 🔧 Advanced Features

### Form Handling
The ContactLayout includes form validation and submission handling:

```jsx
const handleSubmit = async (formData) => {
  // Custom form submission logic
  console.log('Form submitted:', formData);
};
```

### Data Integration
All layouts are designed to work with real data sources:

```jsx
// Example: Fetching products for ecommerce
const [products, setProducts] = useState([]);

useEffect(() => {
  fetch('/api/products')
    .then(res => res.json())
    .then(setProducts);
}, []);
```

### Analytics Integration
Ready for analytics tracking:

```jsx
// Track CTA clicks
const handleCTAClick = () => {
  analytics.track('cta_clicked', {
    layout: 'cta_optimized',
    button: 'primary'
  });
};
```

## 🚀 Performance Optimization

- **Code Splitting**: Each layout is a separate component
- **Lazy Loading**: Images and heavy content can be lazy-loaded
- **Optimized CSS**: Scoped styles prevent conflicts
- **Minimal Dependencies**: Uses only React and styled-jsx

## 📊 SEO Considerations

- Semantic HTML structure
- Proper heading hierarchy
- Meta tags ready for integration
- Structured data markup support
- Fast loading times

## 🔒 Accessibility

- ARIA labels and roles
- Keyboard navigation support
- Screen reader compatibility
- High contrast ratios
- Focus management

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For questions or support, please open an issue in the repository or contact the development team.

---

**Built with ❤️ using React and modern web technologies**