# Gaurav Jani (`janigaurav`) — Portfolio

Minimalist personal portfolio for **Gaurav Jani** (`SDET - II @ Diligent`), built with **React 18** and **Vite** and deployed to GitHub Pages at [janigaurav.github.io](https://janigaurav.github.io/).

## Tech Stack

- **Framework:** React 18, Vite 4
- **Styling:** CSS Modules + custom design tokens (`src/vars.css`, `src/index.css`)
- **Typography:** Outfit (`@fontsource/outfit`) & JetBrains Mono
- **Deployment:** GitHub Actions → GitHub Pages (`.github/workflows/deploy.yml`)

## Project Structure

```text
├── public/                 # Favicon, Open Graph image, robots.txt, sitemap.xml
├── src/
│   ├── components/
│   │   ├── About/          # First-person engineering bio
│   │   ├── Contact/        # Direct links & split-cell URL copy widget
│   │   ├── Experience/     # Work history timeline
│   │   ├── Footer/         # Site footer
│   │   ├── Hero/           # Intro header & primary links
│   │   ├── Navbar/         # Sticky navigation & mobile drawer
│   │   ├── Notes/          # "Now" status & expandable engineering notes
│   │   ├── Projects/       # Featured projects, category filters & repo index
│   │   ├── Skills/         # Categorized technical skills matrix
│   │   └── common/         # Inline SVG icons & Ctrl/Cmd+K command palette
│   ├── data/
│   │   ├── history.json    # Experience entries
│   │   ├── notes.json      # Now items & architecture notes
│   │   ├── projects.json   # Featured & open-source projects
│   │   └── skills.json     # Skills & categories
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
│   └── vars.css
└── index.html              # SEO meta tags, Open Graph & Person JSON-LD
```

## Local Development

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Run ESLint (0 warnings allowed)
npm run lint

# Build production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

## Deployment

Pushes to `main` automatically trigger `.github/workflows/deploy.yml`, which runs `npm ci`, builds the static site with `npm run build`, and deploys `./dist` to GitHub Pages.

## Links

- **Live Site:** [janigaurav.github.io](https://janigaurav.github.io/)
- **GitHub:** [github.com/janigaurav](https://github.com/janigaurav)
- **LinkedIn:** [linkedin.com/in/bitwisebro](https://www.linkedin.com/in/bitwisebro)
