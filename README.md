# NAD+ Supplement Store

A modern, responsive e-commerce application for NAD+ supplements with comprehensive subscription plans and health assessment features.

## 🚀 Features

### 🛍️ **E-commerce Functionality**
- Product carousel with high-quality images
- Interactive product details and pricing
- Shopping cart functionality
- Multiple payment options (Buy Now & Subscribe)

### 💊 **Health Assessment Quiz**
- Interactive 5-question health quiz
- Personalized product recommendations
- Dynamic pricing based on user needs
- Beautiful modal interface with animations

### 💳 **Subscription Plans**
- **3 Tier Plans**: Basic ($39.99), Pro ($79.99), Premium ($119.99)
- **Flexible Billing**: Monthly and yearly options
- **Up to 30% Savings** with yearly subscriptions
- **Free Shipping** on all subscription orders
- **Flexible Management**: Skip, pause, or cancel anytime

### 🎨 **Modern UI/UX**
- Responsive design for all devices
- Smooth animations and transitions
- Gradient backgrounds and modern styling
- Interactive hover effects
- Mobile-optimized interface

### 🔬 **Scientific Backing**
- Featured research from leading scientists
- Clinical study references
- Third-party testing information
- Educational content about NAD+

## 🛠️ **Technology Stack**

- **Frontend**: React 18
- **Styling**: CSS3 with modern features
- **Icons**: Emoji-based icons for universal compatibility
- **Responsive**: Mobile-first design approach
- **Animations**: CSS transitions and keyframes

## 📦 **Components**

### Core Components
- `App.js` - Main application component
- `HeroCarousel.js` - Image carousel with overlay text
- `ProductCarousel.js` - Product showcase carousel
- `HealthQuiz.js` - Interactive health assessment
- `SubscriptionPlan.js` - Subscription plan selection modal

### Styling
- `App.css` - Main application styles
- `HealthQuiz.css` - Quiz component styles
- `SubscriptionPlan.css` - Subscription modal styles
- `HeroCarousel.css` - Carousel component styles
- `ProductCarousel.css` - Product carousel styles

## 🚀 **Getting Started**

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/nad-plus-store.git
   cd nad-plus-store
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📱 **Responsive Design**

The application is fully responsive and optimized for:
- 📱 Mobile devices (320px+)
- 📱 Tablets (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large screens (1200px+)

## 🎯 **Key Features in Detail**

### Health Quiz
- **5 Interactive Questions** covering health goals, energy levels, age, exercise, and challenges
- **Personalized Recommendations** based on user responses
- **Dynamic Pricing** with different product tiers
- **Smooth Animations** and progress tracking

### Subscription Plans
- **Basic Plan**: Perfect for beginners ($39.99/month)
- **Pro Plan**: Most popular choice ($79.99/month)
- **Premium Plan**: Maximum benefits ($119.99/month)
- **Yearly Savings**: Up to 30% discount on annual plans

### Product Showcase
- **High-Quality Images** from Unsplash
- **Detailed Product Information** with features and benefits
- **Comparison Table** against competitors
- **Customer Testimonials** with ratings

## 🔧 **Customization**

### Adding New Products
1. Update the product data in `App.js`
2. Add new product images to the carousel
3. Update pricing and features as needed

### Modifying Subscription Plans
1. Edit the `plans` array in `SubscriptionPlan.js`
2. Update pricing, features, and descriptions
3. Modify the CSS for styling changes

### Styling Changes
- All styles are in separate CSS files
- Use CSS custom properties for easy theming
- Responsive breakpoints are clearly defined

## 📊 **Project Structure**

```
src/
├── components/
│   ├── HealthQuiz.js
│   ├── HealthQuiz.css
│   ├── HeroCarousel.js
│   ├── HeroCarousel.css
│   ├── ProductCarousel.js
│   ├── ProductCarousel.css
│   ├── SubscriptionPlan.js
│   └── SubscriptionPlan.css
├── App.js
├── App.css
├── index.js
└── index.css
```

## 🎨 **Design System**

### Colors
- **Primary**: #667eea (Blue gradient)
- **Secondary**: #764ba2 (Purple gradient)
- **Success**: #28a745 (Green)
- **Text**: #333 (Dark gray)
- **Background**: #f8f9fa (Light gray)

### Typography
- **Headings**: 700-800 font weight
- **Body**: 400-600 font weight
- **Responsive**: Scales with screen size

## 🚀 **Deployment**

### Netlify
1. Build the project: `npm run build`
2. Deploy the `build` folder to Netlify
3. Configure environment variables if needed

### Vercel
1. Connect your GitHub repository to Vercel
2. Vercel will automatically deploy on push to main branch

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add deploy script to package.json
3. Run: `npm run deploy`

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 **Support**

For support or questions, please open an issue on GitHub or contact the development team.

## 🙏 **Acknowledgments**

- Images provided by [Unsplash](https://unsplash.com)
- Icons from [Emoji](https://emojipedia.org)
- Design inspiration from modern e-commerce platforms
- Scientific research references from leading institutions

---

**Made with ❤️ for better health and wellness**