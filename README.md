# Parallax Portfolio Template

A premium parallax portfolio template built with **React, Vite, Tailwind CSS, Framer Motion, and Lenis**.

Designed for digital marketplaces with layered parallax depth, smooth scrolling, and a modern cloud-architect persona.

## Project Overview

This template includes:

- Parallax hero with depth layers and motion-driven background elements
- Smooth scrolling experience powered by Lenis
- Animated section reveals and hover-lift micro interactions
- Modular portfolio sections for skills, projects, experience, and testimonials
- SEO-ready meta tags and full favicon support
- Fully responsive layout for mobile, tablet, desktop, and large screens
- Data-first customization via dedicated config files in `src/data`

Live Demo : https://parallax-portfolio-weld.vercel.app/

## Tech Stack

- React
- Vite
- Tailwind CSS
- Framer Motion
- Lenis smooth scroll
- lucide-react icons

## Installation

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```

## Customization Guide

All user-editable portfolio content is stored in:

- `src/data/profile.js`
- `src/data/projects.js`
- `src/data/skills.js`
- `src/data/experience.js`
- `src/data/testimonials.js`

### What to edit in each file

- `profile.js`
  - Name, role, intro, headline, location, availability
  - Contact details and social links
  - Navigation labels
- `projects.js`
  - Project title, description, tech stack, demo/GitHub links
- `skills.js`
  - Skill groups, descriptions, and icons
- `experience.js`
  - Timeline roles, companies, durations, and summaries
- `testimonials.js`
  - Client quotes, names, and titles

## Icons & SEO

- Meta tags and social previews live in `index.html`
- Favicons and social share image are in `public/`

## Folder Structure

```text
src/
  components/
    ParallaxLayer.jsx
    Reveal.jsx
    SectionHeading.jsx
    iconMap.js
    motion.js
  data/
    experience.js
    profile.js
    projects.js
    skills.js
    testimonials.js
  sections/
    About.jsx
    Contact.jsx
    Experience.jsx
    Footer.jsx
    Hero.jsx
    Navbar.jsx
    Projects.jsx
    Skills.jsx
    Testimonials.jsx
  styles/
    animations.css
  App.jsx
  index.css
  main.jsx
```

## Responsive Targets

Template is designed and tested for:

- 320px
- 375px
- 768px
- 1024px
- 1440px

## Marketplace Readiness Notes

- Clean, reusable component architecture
- Fully data-driven content management
- Smooth parallax and motion system with reduced-motion support

