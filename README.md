# Portfolio starter

A responsive, component-based React portfolio built with Vite.

## Run locally

Install Node.js (which includes npm), then open a terminal in this folder and run:

1. npm install
2. npm run dev

Open the local URL printed by Vite. In VS Code, use Terminal > Run Task > Portfolio: start.

Create a production bundle with npm run build, or use Terminal > Run Task > Portfolio: production build.

## Customize

- Update the name, bio basics, location, email, social links, project cards, and services in src/data/portfolio.js.
- Edit English and Nepali interface copy in src/data/translations.js.
- Adjust the near-black (#101310), warm orange (#da8a4f), and ivory text (#f4efe5) palette at the top of src/styles.css.
- Replace src/Assets/Images/photo.jpeg with your preferred portrait to change the hero background image.
- Replace the sample biography and introduction in src/components/AboutSection.jsx and src/components/Hero.jsx.
- Adjust colors, typography, layout, and responsive breakpoints in src/styles.css.
- Update the page title, description, and social preview tags in index.html.

## Components

- SiteHeader: responsive navigation and availability
- Hero: introduction and work anchor
- WorkSection and ProjectCard: project grid
- AboutSection: biography and services
- ContactSection: copy email and mailto actions
- SiteFooter: social links and current year
