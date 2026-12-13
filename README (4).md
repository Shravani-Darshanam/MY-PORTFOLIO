# Shravani Darshanam | Developer Portfolio

A modern, responsive personal portfolio website with a dark theme, animated terminal-style hero and smooth scroll animations. Built with React and plain CSS.

**Live site:** [PLACEHOLDER: add your Vercel link here]

<!-- [PLACEHOLDER: add a screenshot, e.g. ![Portfolio preview](./screenshot.png)] -->

## About

I'm a final-year B.Tech student in Electronics and Communication Engineering at RGUKT Basar, aspiring to become a Java backend developer. This site showcases my skills, education and projects.

## Features

- Dark theme with violet and cyan accents
- Animated terminal card and typing role text in the hero section
- Scrolling technical skills strip
- Project cards with a hover tilt effect
- Scroll progress bar and smooth section navigation with active link highlighting
- Fade-in animations as you scroll
- Fully responsive on mobile, tablet and desktop
- Respects the reduced-motion setting for accessibility
- All content kept in one file (`src/data.js`) for easy updates

## Sections

Home, About, Projects, Technical Skills, Education, Contact

## Tech Stack

- React 18
- Vite
- CSS (no UI libraries)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) 18 or higher

### Run locally

```bash
git clone https://github.com/Shravani-Darshanam/portfolio.git
cd portfolio
npm install
npm run dev
```

Open the `Local:` link printed in the terminal (usually `http://localhost:5173`).

> **Windows note:** if PowerShell blocks `npm` with a "running scripts is disabled" error, run the commands in Command Prompt (type `cmd` first).

### Build for production

```bash
npm run build
npm run preview
```

## Customize

All text, projects, skills and links live in **`src/data.js`**. Edit that file and the site updates automatically.

## Project Structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── public/
│   └── llms.txt
└── src/
    ├── main.jsx
    ├── App.jsx            # page layout and sections
    ├── data.js            # all site content
    ├── hooks.js           # scroll, typing and reveal hooks
    ├── utils.js
    ├── index.css          # styles and animations
    └── components/
        ├── Navbar.jsx
        ├── Reveal.jsx
        ├── Terminal.jsx
        └── TiltCard.jsx
```

## Deployment

Deployed on [Vercel](https://vercel.com). To deploy your own copy:

1. Push the project to a GitHub repository.
2. Import the repository on Vercel. It detects Vite automatically.
3. Click **Deploy**. Every `git push` to `main` redeploys the site.

## Contact

- Email: shravanidarshanam9@gmail.com
- LinkedIn: [shravani-darshanam](https://www.linkedin.com/in/shravani-darshanam-071875260/)
- GitHub: [Shravani-Darshanam](https://github.com/Shravani-Darshanam)
