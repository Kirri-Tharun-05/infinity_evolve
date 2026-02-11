# Infinity Evolve

A premium, futuristic single-page website for a next-gen gaming studio. Built with **HTML**, **Tailwind CSS**, and **GSAP** animations to deliver an immersive digital experience.

## ✨ Features

- **Futuristic Design**: Dark-themed aesthetic with neon accents (Blue, Purple, Pink).
- **Single Page Architecture (SPA)**: Seamless navigation with smooth scroll transitions.
- **Advanced Animations**: Powered by GSAP (ScrollTrigger, ScrollTo) for reveal effects and smooth scrolling.
- **Interactive Elements**:
  - 🌟 Dynamic Particle Background
  - 🎯 Custom Magnetic Cursor
  - 🎮 3D Tilt Effects on cards
  - 📱 Responsive Mobile Menu
- **Performance**: Optimized load times with a custom preloader.

## 🛠 Tech Stack

- **Core**: HTML5, JavaScript (ES6+)
- **Styling**: Tailwind CSS
- **Animations**: 
  - GSAP (GreenSock Animation Platform)
  - Vanilla Tilt.js
- **Build Tool**: Vite

## 🚀 Getting Started

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd Infinity-Evolve-v1.1
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## 📂 Project Structure

```
Infinity-Evolve-v1.1/
├── src/
│   ├── components/        # Reusable logic (Cursor, HoverFX, Preloader, etc.)
│   ├── main.js            # Main entry point (SPA logic, Content Injection, Animation Setup)
│   └── style.css          # Global styles & Tailwind directives
├── index.html             # Entry HTML template
├── package.json           # Dependencies and scripts
└── tailwind.config.js     # Tailwind CSS configuration
```

## 🎨 Customization

### Colors
Defined in `tailwind.config.js`:
- **Neon Blue**: `#00f3ff`
- **Neon Purple**: `#9d00ff`
- **Neon Pink**: `#ff00ff`

### Content
The main page content is dynamically injected via `src/main.js` in the `initApp()` function. Edit the HTML template strings within this function to modify text, images, or layout structure.

## 📄 License

This project is licensed under the MIT License. 