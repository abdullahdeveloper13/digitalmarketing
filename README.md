# DigitalCraft - Digital Marketing Agency Website

A modern, responsive digital marketing agency website built with React, Vite, and Tailwind CSS. This project features a unique design with glass morphism effects, smooth animations, and a professional layout that showcases digital marketing services.

## 🚀 Features

- **Modern Design**: Glass morphism effects with gradient backgrounds
- **Responsive Layout**: Fully responsive design that works on all devices
- **Smooth Animations**: CSS animations and transitions for enhanced user experience
- **Interactive Components**: Hover effects, modals, and interactive elements
- **Professional Sections**: Hero, Services, About, Portfolio, Testimonials, and Contact
- **Custom Styling**: Unique color scheme and typography using Tailwind CSS

## 🛠️ Technologies Used

- **React 18**: Modern React with hooks and functional components
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework for styling
- **PostCSS**: CSS processing with autoprefixer
- **Google Fonts**: Inter and Poppins fonts for typography

## 📁 Project Structure

```
digitalmarketing/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation component
│   │   ├── Hero.jsx            # Hero section
│   │   ├── Services.jsx        # Services showcase
│   │   ├── About.jsx           # About section with tabs
│   │   ├── Portfolio.jsx       # Portfolio projects
│   │   ├── Testimonials.jsx    # Client testimonials
│   │   ├── Contact.jsx         # Contact form
│   │   └── Footer.jsx          # Footer component
│   ├── App.jsx                 # Main app component
│   ├── index.css               # Global styles and Tailwind imports
│   └── main.jsx                # App entry point
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
├── package.json                # Dependencies and scripts
└── README.md                   # Project documentation
```

## 🎨 Design Features

### Color Scheme
- **Primary**: Blue gradient (#0ea5e9 to #0284c7)
- **Secondary**: Purple gradient (#d946ef to #c026d3)
- **Accent**: Orange gradient (#f97316 to #ea580c)
- **Background**: Dark gradient with purple accents

### Typography
- **Display Font**: Poppins (headings)
- **Body Font**: Inter (body text)
- **Gradient Text**: Primary to secondary gradient for emphasis

### Components
- **Glass Effect**: Backdrop blur with semi-transparent backgrounds
- **Gradient Buttons**: Primary and secondary button styles
- **Hover Effects**: Scale and color transitions
- **Animations**: Fade-in, slide-up, and bounce effects

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd digitalmarketing
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px and above

## 🎯 Key Sections

### 1. Hero Section
- Animated text rotation
- Call-to-action buttons
- Statistics d  isplay
- Floating elements

### 2. Services Section
- 6 service categories
- Interactive cards with hover effects
- Feature lists for each service

### 3. About Section
- Tabbed interface (Mission, Vision, Values, Team)
- Team member profiles
- Company statistics

### 4. Portfolio Section
- Project showcase with images
- Category filtering (simplified version)
- Project descriptions

### 5. Testimonials Section
- Client testimonials carousel
- Star ratings
- Client information and results

### 6. Contact Section
- Contact form
- Company information
- Social media links

## 🎨 Customization

### Colors
Edit the color scheme in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#0ea5e9',
    600: '#0284c7',
    // ... more shades
  },
  secondary: {
    500: '#d946ef',
    600: '#c026d3',
    // ... more shades
  }
}
```

### Fonts
Update fonts in `tailwind.config.js`:
```javascript
fontFamily: {
  'sans': ['Inter', 'system-ui', 'sans-serif'],
  'display': ['Poppins', 'system-ui', 'sans-serif'],
}
```

### Components
Each component is modular and can be easily customized:
- Update content in component files
- Modify styles using Tailwind classes
- Add new sections by creating new components

## 🔧 Development

### Adding New Components
1. Create a new component file in `src/components/`
2. Import and add to `App.jsx`
3. Style using Tailwind CSS classes

### Styling Guidelines
- Use Tailwind utility classes for styling
- Follow the glass morphism design pattern
- Maintain consistent spacing and typography
- Use gradient text for emphasis

### Animation Classes
- `animate-fade-in`: Fade in animation
- `animate-slide-up`: Slide up animation
- `animate-bounce-slow`: Slow bounce animation
- `card-hover`: Card hover effects

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support or questions, please contact:
- Email: hello@digitalcraft.com
- Website: https://digitalcraft.com

### Contact form setup

The contact form sends messages through EmailJS. Copy `.env.example` to `.env` and set
`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`
to the values from your EmailJS account. The template should use `user_name`,
`user_email`, and `message` as its template variables. Restart the Vite dev server
after changing `.env`. On Vercel, add those exact variable names under **Project
Settings → Environment Variables**, enable them for the deployment environment
(usually Production), then create a new deployment. Verify the service ID, template
ID, and public key against EmailJS; Vite embeds `VITE_` variables into the client
bundle, so only use EmailJS's public key here, never a private API key.

---

**Built with ❤️ using React, Vite, and Tailwind CSS**
