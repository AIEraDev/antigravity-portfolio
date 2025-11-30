# Personal Portfolio Website

A stunning, modern personal portfolio website built with React, Vite, Tailwind CSS, and Framer Motion.

## Project Prompt

Build a stunning personal portfolio website with the following requirements:

### PROJECT OVERVIEW

Create a modern, professional portfolio website that showcases creative work with an astounding, cutting-edge interface that makes visitors say "wow."

### CORE FEATURES

1. **Hero Section** - Full-screen animated hero with particle effects or 3D elements
2. **About Section** - Brief introduction with animated text reveals
3. **Projects Gallery** - Interactive grid/masonry layout with smooth hover effects
4. **Skills Section** - Animated skill bars or creative visualization
5. **Contact Form** - Functional form with validation and smooth animations
6. **Dark/Light Mode Toggle** - Seamless theme switching

### DESIGN REQUIREMENTS

- Use glassmorphism, neumorphism, or other modern design trends
- Implement smooth scroll animations (parallax, fade-ins, slide-ins)
- Add micro-interactions on hover and click events
- Use vibrant gradients and bold typography
- Mobile-responsive design
- Loading animations and page transitions
- Interactive cursor effects (custom cursor trail or glow)

### TECHNICAL REQUIREMENTS

- Modern tech stack (React, Vue, or vanilla JS)
- Clean, well-commented code
- Optimized performance (lazy loading images)
- Accessibility considerations
- Cross-browser compatibility

### BONUS FEATURES

- Animated background (particles, waves, or geometric shapes)
- Typing animation for hero text
- Smooth scroll navigation
- Project filtering/sorting functionality
- Testimonials carousel
- Achievement counter animation

Please create a production-ready portfolio that feels alive, premium, and engaging. Focus on creating an emotional impact that makes this stand out from typical portfolio sites.

---

## Features Implemented

### 1. Hero Section

- **Animated Background**: Dynamic gradient and floating orbs using Framer Motion
- **Smooth Entry Animations**: Title and description with staggered animations
- **Interactive Elements**: Call-to-action buttons with hover effects and bouncing scroll indicator
- **Social Links**: Animated social media icons

### 2. About Section

- **Text Reveals**: Scroll-triggered animations that reveal content as user scrolls
- **Visual Elements**: Profile placeholder with decorative background elements
- **Responsive Layout**: Two-column grid that adapts to mobile

### 3. Skills Section

- **Animated Cards**: Skill categories appear with staggered animations
- **Icon Integration**: Clean, modern iconography using Lucide React
- **Hover Effects**: Cards lift and highlight on hover
- **Organized Categories**: Frontend, Backend, Mobile, and DevOps skills

### 4. Projects Gallery

- **Interactive Cards**: Project cards with image overlays and hover effects
- **Action Buttons**: "View Code" and "View Demo" buttons appear on hover
- **Responsive Grid**: Adapts seamlessly from mobile to desktop
- **Tag System**: Technology tags for each project

### 5. Contact Form

- **Form Validation**: Client-side validation for required fields
- **Loading States**: Animated loading spinner during submission
- **Success Feedback**: Success message with icon animation
- **Smooth Animations**: Form fields with focus states and transitions

### 6. Global Features

- **Dark/Light Mode**: Seamless theme toggle with localStorage persistence
- **Custom Cursor**: Interactive cursor that reacts to hoverable elements (desktop only)
- **Smooth Scrolling**: Native smooth scrolling behavior
- **Responsive Navigation**: Mobile hamburger menu with smooth transitions
- **Custom Scrollbar**: Styled scrollbar matching the theme

## Tech Stack

- **Framework**: React 19 + Vite 7
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Scroll Detection**: React Intersection Observer

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── About.jsx
│   ├── Contact.jsx
│   ├── CustomCursor.jsx
│   ├── Footer.jsx
│   ├── Hero.jsx
│   ├── Layout.jsx
│   ├── Navbar.jsx
│   ├── Projects.jsx
│   └── Skills.jsx
├── hooks/
│   └── useTheme.js
├── App.jsx
├── main.jsx
└── index.css
```

## Customization

1. **Update Content**: Replace placeholder text and images in each component
2. **Modify Colors**: Edit the color variables in `src/index.css`
3. **Add Projects**: Update the projects array in `src/components/Projects.jsx`
4. **Social Links**: Update social media links in Hero and Footer components
5. **Contact Form**: Connect to a backend service (EmailJS, Formspree, etc.)

## Deployment

This project can be easily deployed to:

- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

## License

MIT
