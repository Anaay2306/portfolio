# Modern Portfolio Website

A cutting-edge, responsive portfolio website for a Computer Engineering student built with React, featuring modern glassmorphism design, smooth animations, and interactive components.

## 🚀 Features

### Design & UI
- **Modern Glassmorphism Design** - Sleek glass-like components with blur effects
- **Dark/Light Theme Toggle** - Seamless theme switching with localStorage persistence
- **Responsive Design** - Mobile-first approach ensuring perfect display on all devices
- **Smooth Animations** - Powered by Framer Motion for engaging user interactions
- **Interactive Particles** - Dynamic animated background in hero section

### Sections
- **Hero Section** - Animated background with call-to-action buttons
- **About Section** - Personal bio, education details, and achievements
- **Skills Section** - Interactive skill cards with proficiency levels and filtering
- **Projects Section** - Year-wise project showcase with filtering and modal popups
- **Timeline Section** - Academic journey visualization with key milestones
- **Contact Section** - Form validation and multiple contact methods
- **Footer** - Social links, quick navigation, and availability status

### Technical Features
- **Active Section Highlighting** - Navbar automatically highlights current section
- **Scroll-based Animations** - Elements animate as they come into view
- **Form Validation** - Real-time validation for contact form
- **Project Filtering** - Filter projects by year and search by technology
- **Modal System** - Detailed project views with additional information
- **Optimized Performance** - Efficient rendering and smooth scrolling

## 🛠️ Technologies Used

- **React 18** - Modern React with hooks and functional components
- **Framer Motion** - Advanced animations and transitions
- **React Icons** - Comprehensive icon library
- **CSS3** - Modern CSS with custom properties and glassmorphism effects
- **JavaScript ES6+** - Modern JavaScript features

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── About/
│   │   │   ├── About.js
│   │   │   └── About.css
│   │   ├── Contact/
│   │   │   ├── Contact.js
│   │   │   └── Contact.css
│   │   ├── Footer/
│   │   │   ├── Footer.js
│   │   │   └── Footer.css
│   │   ├── Hero/
│   │   │   ├── Hero.js
│   │   │   └── Hero.css
│   │   ├── Navbar/
│   │   │   ├── Navbar.js
│   │   │   └── Navbar.css
│   │   ├── Projects/
│   │   │   ├── Projects.js
│   │   │   └── Projects.css
│   │   ├── Skills/
│   │   │   ├── Skills.js
│   │   │   └── Skills.css
│   │   └── Timeline/
│   │       ├── Timeline.js
│   │       └── Timeline.css
│   ├── contexts/
│   │   └── ThemeContext.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio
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

### Building for Production

```bash
npm run build
```

This creates a `build` folder with optimized production files.

## 🎨 Customization

### Personal Information
Update the following files with your personal information:

1. **Hero Section** (`src/components/Hero/Hero.js`)
   - Change name, title, and description
   - Update social media links

2. **About Section** (`src/components/About/About.js`)
   - Modify bio and education details
   - Update achievements and interests

3. **Skills Section** (`src/components/Skills/Skills.js`)
   - Add/remove skills and proficiency levels
   - Update skill categories

4. **Projects Section** (`src/components/Projects/Projects.js`)
   - Replace with your actual projects
   - Update GitHub and demo links

5. **Contact Section** (`src/components/Contact/Contact.js`)
   - Update contact information
   - Modify form submission logic

6. **Footer** (`src/components/Footer/Footer.js`)
   - Update social links and contact details

### Styling
- **Colors**: Modify CSS custom properties in `src/index.css`
- **Fonts**: Update font imports in `public/index.html`
- **Animations**: Customize Framer Motion animations in component files

### Adding New Sections
1. Create a new component folder in `src/components/`
2. Add the component to `src/App.js`
3. Update navigation in `src/components/Navbar/Navbar.js`

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🎯 Performance Optimizations

- **Lazy Loading**: Components load as needed
- **Optimized Images**: Placeholder system for project images
- **Efficient Animations**: Hardware-accelerated CSS and Framer Motion
- **Minimal Bundle Size**: Tree-shaking and code splitting

## 🔧 Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App (not recommended)

## 🌟 Key Features Explained

### Theme System
The portfolio includes a sophisticated theme system with:
- Light and dark mode support
- CSS custom properties for easy customization
- Smooth transitions between themes
- localStorage persistence

### Animation System
Built with Framer Motion for:
- Page load animations
- Scroll-triggered animations
- Hover and interaction effects
- Smooth page transitions

### Project Showcase
Advanced project filtering and display:
- Year-based categorization
- Technology-based search
- Modal popups with detailed information
- Responsive grid layout

## 🚀 Deployment

### Netlify
1. Build the project: `npm run build`
2. Drag the `build` folder to Netlify
3. Configure custom domain (optional)

### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://yourusername.github.io/portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Run: `npm run deploy`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](issues).

## 📞 Contact

- **Email**: anaay10766@gmail.com
- **LinkedIn**: [Anaay Vakharkar](www.linkedin.com/in/anaayv)
- **GitHub**: [Anaay Vakharkar](https://github.com/Anaay2306)

---

**Built with ❤️ by [Anaay Vakharkar]**

*Computer Engineering Student | Full-Stack Developer | Class of 2028*
