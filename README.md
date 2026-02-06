# RecruiterAI - Landing Page

A production-grade, single-page landing website for RecruiterAI, an AI-powered recruiting automation platform. Built with modern web technologies and designed to convert visitors into customers.

## 🎯 Project Overview

RecruiterAI is a comprehensive landing page showcasing an AI recruiting software that automates resume screening, schedules interviews, and re-engages passive candidates. The landing page features:

- **Hero Section** with floating testimonial cards and gradient headline
- **How It Works** section with 3 automated workflow visualizations
- **Impact & Results** metrics dashboard highlighting key statistics
- **Logo Slider** showcasing trusted company partners
- **Testimonials** from satisfied customers
- **FAQ Section** with accordion-style Q&A
- **Final CTA** with conversion-optimized call-to-actions

## 🚀 Tech Stack

### Core Technologies
- **React 19.2.0** - UI library for building component-based interfaces
- **Vite 7.2.4** - Next-generation frontend build tool for fast development
- **JavaScript (ES6+)** - Modern JavaScript for clean, maintainable code

### Styling & Design
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **@tailwindcss/postcss** - PostCSS plugin for Tailwind v4
- **Framer Motion** - Production-ready animation library for React
- **Custom CSS Variables** - Official RecruiterAI color palette

### UI Components & Icons
- **Lucide React** - Beautiful, consistent icon set
- **Recharts** - Composable charting library (available for data visualization)

### Development Tools
- **ESLint 9.39.1** - Code linting and quality enforcement
- **PostCSS 8.5.6** - CSS transformation and optimization
- **Autoprefixer 10.4.24** - Automatic vendor prefixing

## 📁 Project Structure

```
recruiter-ai/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Fixed navigation bar
│   │   ├── Hero.jsx              # Hero section with testimonials
│   │   ├── Flowcharts.jsx        # Workflow automation diagrams
│   │   ├── Metrics.jsx           # Impact statistics display
│   │   ├── LogoSlider.jsx        # Infinite company logo carousel
│   │   ├── Testimonials.jsx      # Customer testimonials
│   │   ├── FAQ.jsx               # Accordion FAQ section
│   │   └── FinalCTA.jsx          # Final call-to-action
│   ├── App.jsx                   # Main application component
│   ├── main.jsx                  # Application entry point
│   └── index.css                 # Global styles & Tailwind imports
├── public/                       # Static assets
├── index.html                    # HTML template
├── tailwind.config.js            # Tailwind configuration
├── postcss.config.js             # PostCSS configuration
├── vite.config.js                # Vite configuration
└── package.json                  # Project dependencies
```

## 🎨 Design Features

### Color Palette
- **Accent Colors**: #A5D8FF, #D0BCFF, #B197FC
- **Primary**: #3B82F6 (Blue)
- **Backgrounds**: White (#FFFFFF), Light Blue (#EFF6FF), Gray (#F3F4F6)
- **Text**: Gray scale for optimal readability

### Responsive Design
- Desktop-first approach (optimized for 1440px)
- Fully responsive down to mobile (390px)
- Smooth animations and transitions
- Optimized images and lazy loading

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd recruiter-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🛠️ Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build optimized production bundle
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

## 🌐 Deployment

This project is optimized for deployment on:
- **Vercel** (Recommended)
- **Netlify**
- Any static hosting service

Simply connect your repository and deploy with zero configuration.

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎯 Performance Optimizations

- Lazy loading for images
- Code splitting with Vite
- Optimized animations with Framer Motion
- Minimal bundle size with tree-shaking
- Fast page loads with modern build tools


## 👨‍💻 Development

Built with modern web development best practices:
- Component-based architecture
- Reusable, modular components
- Clean, readable code
- Consistent styling with Tailwind
- Smooth user experience with animations

---

**Built with ❤️ using React + Vite + Tailwind CSS**
