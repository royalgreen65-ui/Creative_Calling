# Creative Calling — A Quiet Path Home

A dynamic website inspired by bibleproject.com, built with Preact, Tailwind CSS, and JavaScript.

## 🚀 Live Demo

Visit: http://localhost:5173

## ✨ Features

- **Modern Tech Stack**: Built with Preact, Vite, and Tailwind CSS
- **Responsive Design**: Mobile-first approach with beautiful UI components
- **Dark/Light Theme**: Toggle between themes with persistent storage
- **Smooth Animations**: Fade-in effects and smooth scrolling
- **Biblical Content**: Videos, testimonies, prayer requests, and spiritual resources
- **Component-Based Architecture**: Modular and maintainable code structure

## 🎨 Design Inspiration

Based on the Creative Calling GitHub repository (https://github.com/royalgreen65-ui/creativecalling.github.io), featuring:

- **Source Serif 4** font family for elegant typography
- **Dark theme** with custom accent colors (#8aa7a1)
- **Minimalist design** focused on content and readability
- **Spiritual content sections**: Hero, About, Videos, Wandering, Testimonies, Prayer, Resources

## 🏃‍♂️ Quick Start

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) to view it in your browser.

3. **Build for Production**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
Creative_Calling/
├── public/          # Static assets
├── src/
│   ├── components/  # Reusable components
│   ├── assets/      # Images, scripts, etc.
│   ├── app.jsx      # Main app component
│   ├── main.jsx     # App entry point
│   ├── app.css      # Global styles with Tailwind
│   ├── Header.jsx   # Navigation component
│   ├── Hero.jsx     # Hero banner
│   ├── About.jsx    # About section
│   ├── ContentGrid.jsx # Videos and testimonies
│   ├── StoryViewer.jsx # Story components
│   ├── PrayerRequest.jsx # Prayer form
│   └── Footer.jsx   # Footer with theme toggle
├── index.html       # HTML template
└── package.json     # Dependencies and scripts
```

## 🧩 Components

- **Header**: Navigation with Creative Calling logo and mobile menu
- **Hero**: "Come home. Be still. Listen." with call-to-action buttons
- **About**: Information about Creative Calling's mission and philosophy
- **ContentGrid**: Biblical videos and real stories of faith
- **StoryViewer**: Interactive story display components
- **PrayerRequest**: Secure prayer request form with validation
- **Footer**: Site links and theme toggle button

## 🎨 Styling

- **Tailwind CSS** with custom Creative Calling theme
- **CSS Custom Properties** for theme switching
- **Source Serif 4** Google Font
- **Responsive design** with mobile-first approach
- **Dark/Light theme support**

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server (http://localhost:5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Theme Colors

```css
:root {
  --background: #363636;    /* Dark background */
  --border: #404040;        /* Border color */
  --text-main: #e6e6e6;     /* Main text */
  --text-muted: #b0b0b0;    /* Muted text */
  --accent: #8aa7a1;        /* Creative Calling accent */
  --body-bg: #2f2f2f;      /* Body background */
}
```

## 📱 Features

### Interactive Elements
- **Mobile-responsive navigation** with hamburger menu
- **Smooth scrolling** for anchor links
- **Theme toggle** with localStorage persistence
- **Copy scripture** buttons for easy sharing
- **Form validation** with honeypot spam protection
- **Fade-in animations** on scroll

### Content Sections
- **Biblical Videos**: Embedded YouTube videos of biblical stories
- **Wandering**: Reflection on spiritual dangers of self-reliance
- **Real Stories**: Community testimonies and experiences
- **Prayer Requests**: Secure form for prayer submissions
- **Resources**: Curated Bible study tools and apps

## 🌐 Deployment

1. Build the project: `npm run build`
2. Deploy the `dist/` folder to your hosting service
3. Configure your web server to serve the index.html for all routes

## 🙏 Mission

Creative Calling exists for the weary soul who has grown tired of endless spiritual achievement. We believe the Gospel is not a call to constant striving, but an invitation to rest.

> "Be still, and know that I am God." — Psalm 46:10

---

Built with ❤️ using modern web technologies and inspired by the original Creative Calling design.