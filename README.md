# NAD+ Product Page - Wireframe Demo

A React-based interactive mockup of a Shopify-style e-commerce product page for NAD+ supplements, built using wireframe principles with HTML, CSS, and JavaScript.

## Features

### Wireframe Sections
- **Hero Section**: Product image, name, pricing, and CTAs
- **Key Benefits**: 4 benefit cards with icons and descriptions
- **How It Works**: 3-step process visualization
- **Testimonials**: Customer reviews with ratings
- **Science Behind NAD+**: Educational content with illustrations
- **Comparison Table**: NAD+ vs other brands
- **Call-to-Action**: Final purchase encouragement
- **Footer**: Company links and newsletter signup

### Interactive Elements
- **Quantity Selector**: Add/remove items from cart
- **Modal Windows**: Click buttons to see demo interactions
- **Email Subscription**: Newsletter signup functionality
- **Responsive Design**: Mobile-first approach
- **Hover Effects**: Enhanced user experience

### Design Principles
- **Wireframe Style**: Box-based layout with clear labels
- **Image Placeholders**: Dashed boxes for visual content
- **Monochrome Design**: Focus on structure over aesthetics
- **Clear Hierarchy**: Typography and spacing guide attention
- **Accessibility**: Keyboard navigation and focus states

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Open Browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Project Structure

```
src/
├── App.js          # Main React component
├── App.css         # Component-specific styles
├── index.js        # React entry point
└── index.css       # Global styles and wireframe styling

public/
└── index.html      # HTML template

package.json        # Dependencies and scripts
README.md          # Project documentation
```

## Key Components

### Wireframe Boxes
Each section is wrapped in a `.wireframe-box` class that provides:
- Clear borders and spacing
- Consistent padding and margins
- Visual separation between sections

### Image Placeholders
Different sizes available:
- `.image-placeholder.small` - 60px height, 80px width
- `.image-placeholder.medium` - 120px height, 150px width  
- `.image-placeholder.large` - 200px height, 300px width

### Interactive Demo
Click the "🎯 Interactive Demo" button in the top-right corner to see modal interactions for:
- Buy Now → Checkout flow
- Learn More → Product details
- Science Learn More → Research page
- Subscribe → Newsletter confirmation

## Responsive Design

### Desktop (1200px+)
- Full-width layout with maximum 1200px container
- Multi-column grids for benefits and testimonials
- Side-by-side hero section layout

### Tablet (768px - 1199px)
- Adjusted grid columns
- Maintained readability and usability

### Mobile (320px - 767px)
- Single-column layout
- Stacked hero section
- Simplified navigation
- Touch-friendly buttons

## Customization

### Colors
Modify CSS custom properties in `index.css`:
```css
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  --success-color: #28a745;
  --border-color: #333;
}
```

### Layout
Adjust grid systems and flexbox properties:
```css
.benefits-grid {
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}
```

### Typography
Modify font families and sizes:
```css
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto';
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development Notes

### Adding New Sections
1. Create new wireframe box in `App.js`
2. Add appropriate CSS classes
3. Include image placeholders where needed
4. Test responsive behavior

### Interactive Features
- Use React state for dynamic content
- Implement click handlers for CTAs
- Add form validation for inputs
- Include loading states for better UX

### Performance
- Optimize images when replacing placeholders
- Use CSS Grid and Flexbox for layouts
- Minimize JavaScript bundle size
- Implement lazy loading for large sections

## License

This project is for demonstration purposes. Feel free to use and modify for your own projects.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For questions or issues, please refer to the documentation or create an issue in the repository.
# wireframe
