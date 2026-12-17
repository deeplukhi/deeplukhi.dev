<div align="center">

# Deep Lukhi — Portfolio

[![Live Demo](https://img.shields.io/badge/Live_Demo-Visit_Portfolio-3cffd0?style=for-the-badge&logo=vercel&logoColor=black)](https://deeplukhi.vercel.app)
[![Resume](https://img.shields.io/badge/Resume-Download_PDF-5200ff?style=for-the-badge&logo=readthedocs&logoColor=white)](https://deeplukhi.vercel.app/DEEP_LUKHI.pdf)
[![GitHub](https://img.shields.io/badge/GitHub-deeplukhi-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/deeplukhi)

**A modern, responsive software engineer portfolio with a bold editorial-tech visual style.**

[View Live](https://deeplukhi.vercel.app) • [Projects](https://deeplukhi.vercel.app/projects) • [Experience](https://deeplukhi.vercel.app/experience)

</div>

---

## About

This repository contains the personal portfolio of **Deep Lukhi**, a software engineering undergraduate passionate about backend development, data structures and algorithms, system design, and building clean, scalable systems.

The site presents work experience, projects, education, achievements, technical skills, and a contact section in an expressive, terminal-inspired interface.

## Highlights

- Bold editorial and terminal-inspired visual design
- Fully responsive layout across desktop, tablet, and mobile
- Smooth scroll and scroll-triggered animations
- Custom cursor and animated hero experience
- Dedicated Projects and Experience pages
- Downloadable resume
- Social and direct contact links
- Accessible navigation and reduced-motion support
- Deployed and optimized on Vercel

## Tech Stack

| Category | Technologies |
| --- | --- |
| Framework | React 18, Vite |
| Language | TypeScript |
| Styling | Tailwind CSS, custom CSS |
| Animation | Framer Motion |
| UI | shadcn/ui, Radix UI, Lucide React |
| Routing | React Router DOM |
| Forms | React Hook Form, Zod |
| State & Data | TanStack Query |
| Deployment | Vercel |

## Portfolio Sections

- **Hero** — Terminal-style introduction and resume/download actions
- **About** — Personal introduction and key statistics
- **Projects** — Featured full-stack, AI, graph, and CLI projects
- **Experience** — Backend development internship and detailed responsibilities
- **Education** — Academic background
- **Achievements** — Competitive programming and university recognition
- **Skills** — Languages, frameworks, databases, concepts, and tools
- **Contact** — Email, phone, location, social profiles, and contact form

## Featured Projects

- **Rouletteal** — AI-powered technical interview practice platform
- **SnippetVault** — Full-stack code snippet manager with OAuth and PostgreSQL
- **Route Optimizer** — Cost-effective route and fuel-stop optimization API
- **ClipWise** — AI-powered YouTube video summarizer
- **Inventory Management API** — RESTful CRUD API with search and pagination
- **Authentication API** — Secure JWT and bcrypt authentication service
- **Social Recommendation Engine** — Graph-based recommendations using BFS
- **Flight Route Planner** — Dijkstra-based route planning engine

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone https://github.com/deeplukhi/deeplukhi-portfolio-v1.git
cd deeplukhi-portfolio-v1
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:8080` in your browser, or use the URL printed by Vite.

### Production Build

```bash
npm run build
npm run preview
```

The production-ready output is generated in the `dist` directory.

## Project Structure

```text
.
├── public/
│   ├── DEEP_LUKHI.pdf
│   ├── favicon.io.ico
│   └── robots.txt
├── src/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   ├── pages/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.ts
└── vite.config.ts
```

## Routes

| Route | Description |
| --- | --- |
| `/` | Home page and portfolio sections |
| `/projects` | Complete project collection |
| `/experience` | Detailed professional experience |
| `/*` | Custom not-found page |

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## Deployment

The portfolio is configured for Vercel deployment. The `vercel.json` rewrite rule sends application routes to `index.html`, supporting client-side routing for `/projects`, `/experience`, and other routes.

## Contact

- **Email:** [deeplukhi11@gmail.com](mailto:deeplukhi11@gmail.com)
- **LinkedIn:** [linkedin.com/in/deeplukhi](https://www.linkedin.com/in/deeplukhi/)
- **GitHub:** [github.com/deeplukhi](https://github.com/deeplukhi)
- **Twitter/X:** [x.com/DeepLukhi11](https://x.com/DeepLukhi11)
- **LeetCode:** [leetcode.com/u/deeplukhi11](https://leetcode.com/u/deeplukhi11/)

## License

This project is a personal portfolio. Please contact the owner before reusing its design or personal content.

---

<div align="center">

Built with passion by **Deep Lukhi**

</div>
