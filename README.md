# CRED Website Clone — React.js

A pixel-perfect, fully responsive React.js clone of the CRED fintech website with premium dark theme, animations, and NeoPOP-style UI.

## ✨ Features

- **Hero Section** — Fullscreen dark theme, parallax mouse tracking, floating credit card with 3D tilt effect
- **Marquee Ticker** — Smooth scrolling feature keywords
- **About Section** — Members-only philosophy, stacked card animation, scroll reveals
- **Features Grid** — 6 feature cards with hover effects, NeoPOP shadows
- **How It Works** — Animated step-by-step process
- **Stats Section** — Animated counters (count-up on scroll), App Store ratings
- **Security Section** — 6 security feature cards, compliance badges
- **Testimonials** — Auto-rotating member testimonials with avatar navigation
- **App Download** — Phone mockup with app UI preview
- **Footer** — Full sitemap, social links, regulatory badges

## 🎨 Design System

- **Theme**: Dark luxury — deep blacks, gold accents, premium cream typography
- **Typography**: Bebas Neue (display) + DM Sans (body) + Space Mono (code/labels)
- **NeoPOP UI**: 3D button shadows, sharp borders, gold gradients
- **Glassmorphism**: Backdrop blur cards throughout
- **Custom Cursor**: Gold dot + ring follower
- **Animations**: Float, glow, count-up, scroll reveals, marquee, shimmer

## 🚀 Tech Stack

- React 18
- Vite
- Tailwind CSS
- Framer Motion (optional — hooks used for CSS transitions)
- react-icons (for nav and footer icons)
- Custom `useInView` hook for scroll-triggered animations

## 📦 Setup

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build
```

## 📁 Project Structure

```
cred-clone/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          — Fixed nav with scroll effect + mobile menu
│   │   ├── Hero.jsx            — Fullscreen hero with 3D card
│   │   ├── Marquee.jsx         — Scrolling feature ticker
│   │   ├── About.jsx           — Philosophy + stacked cards
│   │   ├── Features.jsx        — 6-feature grid with hover
│   │   ├── HowItWorks.jsx      — 4-step process
│   │   ├── Stats.jsx           — Animated counters + app ratings
│   │   ├── Security.jsx        — Security features grid
│   │   ├── Testimonials.jsx    — Auto-rotating testimonials
│   │   ├── AppDownload.jsx     — Download CTA + phone mockup
│   │   ├── Footer.jsx          — Full footer
│   │   ├── Loader.jsx          — Premium loading screen
│   │   ├── CustomCursor.jsx    — Gold custom cursor
│   │   └── useInView.js        — Scroll intersection hook
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css               — Tailwind + custom component classes
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🎯 Customization

- **Colors**: Edit `tailwind.config.js` → `theme.extend.colors.cred`
- **Fonts**: Change Google Fonts in `index.html` and `tailwind.config.js`
- **Content**: Update data arrays in each component file
- **Animations**: Keyframes and timing in `tailwind.config.js` and `index.css`

## 📱 Responsive

Fully responsive across:
- Mobile: 320px+
- Tablet: 768px+
- Desktop: 1280px+

---

Built with ❤️ — CRED clone for educational purposes.
