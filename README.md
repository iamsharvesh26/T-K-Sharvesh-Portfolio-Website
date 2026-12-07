# K Sharvesh — Modern Portfolio Website

Built with **React 18**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**, featuring an interactive particle canvas, animated hardware/software showcase, filterable skills, project case-study modals, and a built-in **Sharvesh AI** resume chat assistant.

## Prerequisites

- [Node.js LTS](https://nodejs.org/) (v18+ recommended) and `npm`

## Run Locally

```bash
cd portfolio
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Features Included

- **Interactive Particle Network & Cyber Grid** (`src/components/ParticleCanvas.jsx`)
- **Dark / Light Theme Toggle & Scroll Progress Bar** (`src/components/Navbar.jsx`)
- **Interactive Hero Telemetry Widget** (`React.jsx`, `ATmega16.c` GPIO pin simulator, and metrics) (`src/components/Hero.jsx`)
- **Bento Highlights & Awards** (`src/components/BentoHighlights.jsx`)
- **Filterable Skills Matrix** (`src/components/SkillsSection.jsx`)
- **Internships & Education Timeline** (`src/components/ExperienceTimeline.jsx`)
- **Projects Showcase with Animated Visuals & Modal** (`src/components/ProjectsSection.jsx`)
- **Built-in AI Chat Assistant ("Sharvesh AI")** — works offline out-of-the-box with resume-grounded Q&A and supports an optional Gemini API key in settings (`src/components/ChatAssistant.jsx`, `src/utils/chatEngine.js`)
