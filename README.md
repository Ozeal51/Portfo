# Hosea Agbo — Portfolio

A modern, professional, fully responsive portfolio website for **Hosea Agbo** (Full Stack Web Developer & AI Enthusiast).

Built with **React (Vite)** + **React Bootstrap**, featuring smooth animations via **Framer Motion**, a **dark/light theme toggle**, animated skill bars, and project filtering.

## Features

- Responsive layout for mobile, tablet, and desktop
- React Bootstrap UI components with custom styling
- Smooth section animations (respects `prefers-reduced-motion`)
- Dark/Light theme toggle (Bootstrap `data-bs-theme` + localStorage)
- Skills section with animated progress bars
- Projects grid with category filtering and hover interactions
- Accessible structure (skip link, semantic sections, labeled controls)
- SEO-friendly `<head>` metadata (title/description/Open Graph)

## Tech Stack

- React + Vite
- React Bootstrap + Bootstrap
- Framer Motion
- React Icons

## Getting Started

Install dependencies:

```bash
npm install
```

Start the dev server:

```bash
npm run dev
```

Production build:

```bash
npm run build
```

Lint:

```bash
npm run lint
```

Preview the build:

```bash
npm run preview
```

## Project Structure

```text
src/
  components/
    SiteNavbar.jsx
  sections/
    Hero.jsx
    About.jsx
    Skills.jsx
    Projects.jsx
    Journey.jsx
    Testimonials.jsx
    Contact.jsx
    Footer.jsx
  theme/
    ThemeProvider.jsx
  App.jsx
  App.css
  index.css
  main.jsx
```

## Customization Guide

### Contact details

Update the placeholder email and social links in:

- `src/sections/Contact.jsx`
- `src/sections/Footer.jsx`

### Projects

Update project titles, descriptions, tags, and links in:

- `src/sections/Projects.jsx`

### CV download

The “Download CV” button links to:

- `/Hosea-Agbo-CV.pdf`

To enable it, place your PDF here:

- `public/Hosea-Agbo-CV.pdf`

### Theme colors

Theme styles live in:

- `src/index.css` (palette + background)
- `src/App.css` (components/sections styling)

## Deployment

This is a static Vite build. Deploy the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages, etc.).
