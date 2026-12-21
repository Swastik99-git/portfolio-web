# Swastik Biswal — Portfolio

**Full Stack Developer | Exploring AI & Generative AI**

My personal portfolio: projects, skills, my roadmap from MERN to AI-enabled full stack, experience and contact.

🌐 **Live:** https://portfolio-swastik-six.vercel.app/
📂 **Source:** https://github.com/Swastik99-git/portfolio-web

---

## Sections

- **Hero:** who I am, what I'm looking for, CV download, socials
- **About:** my journey, education and certifications
- **Skills:** grouped honestly: *built & deployed with*, *working knowledge*, *Generative AI (hands-on)*, *learning next*
- **Projects:** featured case studies (problem → what I built → engineering highlight → result) plus the full collection, filterable by **AI & GenAI / Full Stack / Frontend**
- **AI Journey:** where I am on my 10-phase, project-based AI roadmap
- **Experience & education** timeline
- **Contact:** EmailJS form, contact details, résumé

## Featured projects

| Project | What it is | Stack |
|---|---|---|
| [InboxIQ](https://inboxiq-beta.vercel.app) | AI triage for a job-search inbox: validated JSON output, prompt versions measured with an eval set, 128 tests + eval gate in CI | React, Express, MongoDB, Zod, Groq/Ollama, Vitest |
| [Pocket Assistant](https://github.com/Swastik99-git/pocket-assistant) | Streaming AI chat with memory, personas and a token/cost meter; 30 tests | React, Express, MongoDB, SSE, Zod, Vitest |
| [Chatty](https://github.com/Swastik99-git/fullstack-chat-app) | Real-time MERN chat with online status and image sharing | React, Node, MongoDB, Socket.IO, JWT, Cloudinary |
| [Village Cricket](https://github.com/Swastik99-git/village-cricket) | Match and player management for a local club, with Row Level Security | React, TypeScript, Supabase, PostgreSQL |

More: FindYourPlace, CineSearch, Marvel Verse, VANTA Motorcycles.

## Tech stack

React 19 · Vite 7 · Tailwind CSS v4 · lucide-react · EmailJS · self-hosted fonts (Inter, Playfair Display via Fontsource). Deployed on Vercel.

## Performance, accessibility & SEO

- Images served as WebP at display size (≈2.8 MB → ≈0.2 MB), lazy-loaded below the fold, with width/height set (no layout shift)
- Scroll-reveal animations with `IntersectionObserver`; all motion respects `prefers-reduced-motion`
- EmailJS loaded only when the form is submitted
- Semantic landmarks, labelled form fields, `aria-label`s on icon links, skip link, visible focus styles
- Meta description, Open Graph/Twitter cards, JSON-LD `Person`, canonical URL, `robots.txt`, `sitemap.xml`

## Editing content

All content lives in **`src/data/`**, so updating the site rarely needs component changes:

| File | Contains |
|---|---|
| `profile.js` | Name, title, contact details, social links, nav links |
| `projects.js` | Every project (featured flag, categories, case-study fields, links, image) |
| `skills.js` | Skill groups and the hero marquee |
| `journey.js` | AI roadmap phases and their status |
| `experience.js` | Timeline entries and certifications |

Project screenshots go in `public/projects/` (WebP, about 960 px wide).

## Folder structure

```text
├── public/            # favicon, OG image, résumé, robots.txt, sitemap.xml, images
│   └── projects/      # project screenshots (.webp)
└── src/
    ├── components/    # Button, AnimatedBorderButton, ProjectCard, SectionHeader, SocialIcon
    ├── data/          # all site content
    ├── hooks/         # useReveal (scroll animations), useActiveSection (nav highlight)
    ├── layout/        # Navbar, Footer
    ├── sections/      # Hero, About, Skills, Projects, Journey, Experience, Testimonials, Contact
    ├── App.jsx
    ├── main.jsx
    └── index.css      # theme tokens and global styles
```

## Run locally

```bash
git clone https://github.com/Swastik99-git/portfolio-web.git
cd portfolio-web
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run lint
```

The contact form needs EmailJS keys in a `.env` file (not committed):

```env
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

## Connect

- GitHub: https://github.com/Swastik99-git
- LinkedIn: https://www.linkedin.com/in/swastik-biswal-b691592a6/
- Dev.to: https://dev.to/swastikbiswal
