# Parv Shah — Portfolio

Personal portfolio website of **Parv Shah** (`parvvcodes`), a Computer Science student building web applications and machine learning solutions with React, Python, Django, and modern web technologies.

- **Repository:** [github.com/parvvcodes/Portfolio](https://github.com/parvvcodes/Portfolio)
- **Live Demo:** `[Add your Vercel deployment URL here]`

---

## Key Features

- **Fully Responsive Design:** Adapts cleanly across small phones (`320px+`), large phones, tablets, laptops, and wide desktop screens with fluid typography, touch-friendly `44×44px+` controls, and zero horizontal overflow.
- **Responsive Navigation & Theme Toggle:** Fixed icon sidebar on desktop (`lg+`) and a collapsible mobile top bar + drawer with body scroll locking, paired with a persistent Light/Dark mode toggle and theme-adaptive `PS` SVG logo.
- **Hero & Resume Actions:** Quick introduction, social links, and a **Resume** menu supporting both in-browser viewing and one-click PDF download (`/Parv_Shah_Resume.pdf`).
- **About Me & Education:** Profile photo, bio, academic background (BTech in Computer Science & Engineering, Class 12, Class 10), and languages known.
- **Skills & Coursework:** Categorized tech stack (`Languages`, `Frontend`, `Backend`, `Data Science`, `Database`, `Tools`) with Devicon logos and relevant coursework highlights.
- **Featured Projects:** Desktop vertical timeline and a mobile horizontal swipe carousel with `requestAnimationFrame`-synced pagination dots, tap-to-scroll dot navigation, and detailed project modals.
- **Work Experience Timeline:** Dedicated section highlighting industry experience as a Python Developer at Promount Technologies LLP.
- **Contact & Footer:** Accessible contact form with high-contrast text selection in both light and dark modes, plus direct email link.

---

## Tech Stack

Built as a purely static single-page application using:

- **Framework:** [React](https://react.dev/) (`^18.2.0`), `react-dom` (`^18.2.0`)
- **Build Tool:** [Vite](https://vitejs.dev/) (`^5.0.8`), `@vitejs/plugin-react` (`^4.2.1`)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) (`^3.4.0`), PostCSS (`^8.4.32`), Autoprefixer (`^10.4.16`)
- **Animations & Viewport Triggers:** `@react-spring/web` (`^9.7.3`), `react-intersection-observer` (`^9.5.3`)
- **Modals & Carousels:** `react-modal` (`^3.16.1`), `react-slick` (`^0.29.0`), `slick-carousel` (`^1.8.1`)
- **Icons & Typography:** Inline SVGs, Devicon CDN icons, Google Fonts (`Inter`, `JetBrains Mono`, `Sora`)

---

## Folder Structure

```text
Portfolio/
├── public/
│   ├── favicon.svg              # Adaptive light/dark browser tab icon
│   ├── logo-light.svg           # Light mode PS monogram SVG
│   ├── logo-dark.svg            # Dark mode PS monogram SVG
│   ├── Parv_Shah_Resume.pdf     # Downloadable & viewable resume PDF
│   └── ...                      # Static project preview images
├── src/
│   ├── assets/
│   │   └── parv.jpg             # Profile photo
│   ├── components/
│   │   ├── Navbar.jsx           # Desktop sidebar, mobile drawer, PS BrandLogo
│   │   ├── LightDarkToggle.jsx  # Persistent light/dark theme switcher
│   │   ├── Hero.jsx             # Landing hero, Resume dropdown, social links
│   │   ├── AboutMe.jsx          # Bio, education cards, languages known
│   │   ├── TechStack.jsx        # Categorized skills grid & coursework
│   │   ├── Projects.jsx         # Desktop timeline, mobile swipe carousel & modal
│   │   ├── Experience.jsx       # Work experience timeline
│   │   ├── Contact.jsx          # Contact form & direct email link
│   │   └── Footer.jsx           # Copyright & stack credit
│   ├── App.jsx                  # Root layout & section composition
│   ├── App.css                  # Carousel & scrollbar utilities
│   ├── index.css                # Tailwind directives, selection & modal styles
│   └── main.jsx                 # React entry point
├── index.html                   # HTML shell, viewport & SEO meta tags
├── package.json                 # Project dependencies & scripts
├── tailwind.config.js           # Theme colors, fonts & darkMode config
├── vite.config.js               # Vite React plugin configuration
└── vercel.json                  # SPA rewrite rules for Vercel hosting
```

---

## Local Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/parvvcodes/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed in the terminal (default `http://localhost:5173/`).

4. **Build and preview for production:**
   ```bash
   npm run build
   npm run preview
   ```

---

## Deployment (Vercel)

This project is pre-configured for static deployment on **Vercel** via `vercel.json` (which rewrites all routes to `/index.html`):

1. Push your repository to GitHub (`parvvcodes/Portfolio`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Vite preset settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**, then update the **Live Demo** link at the top of this README with your deployed URL.

---

## Contact & Links

- **GitHub:** [github.com/parvvcodes](https://github.com/parvvcodes)
- **LinkedIn:** [linkedin.com/in/parv-shah-778872305](https://www.linkedin.com/in/parv-shah-778872305/)
- **Email:** [shahparv100@gmail.com](mailto:shahparv100@gmail.com)
