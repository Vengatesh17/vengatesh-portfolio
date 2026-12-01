# Vengatesh R — Personal Portfolio

A light-themed, responsive personal portfolio built for **Vengatesh R** (B.Tech Artificial Intelligence and Data Science student and Aspiring Full Stack Developer), combining modern 2D Framer Motion transitions with lazy-loaded Three.js / React Three Fiber 3D visuals.

## Technologies Used

- **Frontend:** React.js (`^19.0.0`), JavaScript (ES Modules), CSS3 (custom design tokens)
- **Build Tool:** Vite (`^6.0.0`) + `@vitejs/plugin-react`
- **2D Motion:** Framer Motion (`^14.14.0`)
- **3D Graphics:** Three.js (`^0.187.0`), React Three Fiber (`^9.8.2`), Drei (`^10.7.9`)
- **Icons:** Lucide React (`^1.84.0`) & custom brand SVGs

## Key Features

- **Global Light Design System:** Consistent `#F8FAFC` / `#FFFFFF` surfaces with `#4F46E5`, `#38BDF8`, and `#8B5CF6` accents and `Inter` typography.
- **Sticky Responsive Navbar:** `VR` brand badge, smooth section scrolling, animated active pill indicator (`layoutId`), and mobile hamburger drawer.
- **Interactive 3D Hero Section:** Lazy-loaded Three.js geometric shapes, blue/violet particles, mouse parallax camera rig, editable `VR` profile card, resume link (`/resume.pdf`), and editable social links.
- **About Me & Education Sections:** Scroll-triggered bio cards, interest cards, career objective, and academic timeline (`Vel Tech Multi Tech`, `2023–2027`, editable CGPA & placeholders).
- **3D Tilt Technical Skills:** Six skill categories (15 skills) with technology logos, skill-level labels, and mouse-driven 3D perspective tilt without fake percentages.
- **Animated Internship Timeline:** Vertical animated timeline showcasing `UI/UX Design Intern` (`Velozity Global Solution India Pvt. Ltd.`) and `Full Stack Development Intern` (`IPCS Global`) with editable placeholders.
- **Featured 3D AI Project Showcase:** Highlights the *AI-Based Personal Finance, Investment Assistant & Stock Market Prediction System* with an illustrative 3D dashboard concept (coins, animated chart bars, glassmorphism cards), responsible AI safeguards, expandable architecture overview, plus cards for *Exam Seating Arrangement System* and *Student Grievance Support Portal*.
- **Validated Contact Section & Light Footer:** Client-side form validation, editable contact/form endpoint integration (`src/data/contact.js`), dynamic copyright year, quick links, and smooth Back-to-Top button.
- **Performance & Accessibility:** Lazy-loaded 3D chunks, `IntersectionObserver` + tab-visibility `frameloop` pausing, static WebGL fallbacks, `prefers-reduced-motion` support, semantic landmarks, and keyboard skip link.

## Folder Structure

```text
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   ├── components/
│   │   ├── three/
│   │   │   ├── AmbientBackground3D.jsx
│   │   │   ├── FinanceProjectScene.jsx
│   │   │   └── HeroScene3D.jsx
│   │   ├── Canvas3DWrapper.jsx
│   │   ├── Footer.css
│   │   ├── Footer.jsx
│   │   ├── MotionPrimitives.jsx
│   │   ├── Navbar.css
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SkillCard.jsx
│   │   └── SocialIcons.jsx
│   ├── data/
│   │   ├── aboutEducation.js
│   │   ├── contact.js
│   │   ├── experience.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── sections/
│   │   ├── About.css / About.jsx
│   │   ├── Contact.css / Contact.jsx
│   │   ├── Education.css / Education.jsx
│   │   ├── Experience.css / Experience.jsx
│   │   ├── Hero.css / Hero.jsx
│   │   ├── Projects.css / Projects.jsx
│   │   └── Skills.css / Skills.jsx
│   ├── styles/
│   │   ├── animations.css
│   │   ├── global.css
│   │   └── variables.css
│   ├── App.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
├── README.md
├── vercel.json
└── vite.config.js
```

## Before Publishing

Update your personal details and optional links in the `src/data/` files and `public/`:
- Add your resume file at `public/resume.pdf`
- Update social/email/form endpoint placeholders in `src/data/profile.js` and `src/data/contact.js`
- Update project URLs and editable descriptions in `src/data/projects.js`
- Update internship dates/notes in `src/data/experience.js` and coursework/achievements/certifications in `src/data/aboutEducation.js`

## Installation & Commands

Install dependencies:

```bash
npm install
```

Run the local development server:

```bash
npm run dev
```

Build for production (outputs to `dist/`):

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment on Vercel

1. Push your repository to GitHub, GitLab, or Bitbucket (ensure `.gitignore` excludes `node_modules/` and `dist/`).
2. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import your portfolio repository — Vercel will automatically detect **Vite** via `vercel.json` (`Build Command: npm run build`, `Output Directory: dist`).
4. If you add a public contact form endpoint later via environment variables (e.g., `VITE_CONTACT_FORM_ENDPOINT`), add it under **Project Settings → Environment Variables** (never store private server secrets in `VITE_*` variables).
5. Click **Deploy** (or run `npx vercel --prod` from the project root if using the Vercel CLI). `vercel.json` includes an SPA rewrite rule so refreshing any route resolves cleanly to `index.html`.
