# Parv Shah — Portfolio

Personal portfolio website of **Parv Shah** (`parvvcodes`), a Computer Science undergraduate building web applications, data analytics tools, and machine learning solutions with React, Python, FastAPI, and SQL.

- **Repository:** [github.com/parvvcodes/Portfolio](https://github.com/parvvcodes/Portfolio)
- **Live Site:** [parvvcodes.github.io/Portfolio](https://parvvcodes.github.io/Portfolio/)

---

## Key Features

- **Fixed Navbar, Search Palette & Theme Toggle:** Top fixed navigation bar (`Navbar.jsx`) with active section tracking, slide-over mobile drawer with body scroll locking, persistent Light/Dark mode switcher (`LightDarkToggle.jsx`), and a keyboard-accessible command search modal (`SearchModal.jsx`, `Ctrl+K` or `/`).
- **Hero & Interactive Vintage CRT TV:** Responsive hero (`Hero.jsx`) featuring a centered mobile/tablet initial-viewport layout, two-column desktop layout, **View projects** and **Resume** (in-browser view / PDF download) actions, social links, and an interactive SVG + Canvas CRT television (`RetroCRT.jsx`) with:
  - 4 switchable channels (`Vice Sunset`, `Think · Build · Evolve`, `Forest Falls` video, `No Signal` static)
  - Picture presets (`Normal`, `High Contrast Retro`, `Bright Vivid`), scanlines toggle, and CRT power-off/on animations
- **01 / About (`AboutMe.jsx`):** Profile photo, location (`Ahmedabad, Gujarat, India`), languages (`English`, `Gujarati`, `Hindi`), narrative bio, and education cards (B.Tech in Computer Science & Engineering, Class XII, Class X).
- **02 / Skills (`TechStack.jsx`):** Continuous right-to-left rolling marquee grouped into 6 categories (`Languages`, `Frontend`, `Backend`, `Data Science`, `Database`, `Tools`) with Devicon icons and mobile-optimized pill sizing.
- **03 / Projects (`Projects.jsx`):** Featured project cards (`RepoLens - GitHub Repository Intelligence Platform`, `CSV DataLens - CSV Analytics Dashboard`) with tech badges, GitHub links, and `react-modal` detail views with video demos.
- **04 / Experience (`Experience.jsx`):** Work experience card highlighting Python Developer internship work at Promount Technologies LLP (churn/loan default prediction models, market basket analysis, and end-to-end ML pipelines).
- **05 / Contact & Footer (`Contact.jsx`, `Footer.jsx`):** Direct contact links (email, phone, location), `mailto:`-backed inquiry form, and quick footer navigation.

---

## Tech Stack

- **Framework:** [React](https://react.dev/) (`^18.2.0`), `react-dom` (`^18.2.0`)
- **Build Tool:** [Vite](https://vitejs.dev/) (`^5.0.8`), `@vitejs/plugin-react` (`^4.2.1`)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) (`^3.4.0`), PostCSS (`^8.4.32`), Autoprefixer (`^10.4.16`)
- **UI & Utilities:** `react-modal` (`^3.16.1`), `@react-spring/web` (`^9.7.3`), `react-intersection-observer` (`^9.5.3`), `react-slick` (`^0.29.0`)
- **Icons & Typography:** Custom inline SVGs, Devicon CDN icons, Google Fonts (`Instrument Sans`, `JetBrains Mono`)

---

## Folder Structure

```text
Portfolio/
├── .github/workflows/
│   └── deploy.yml               # GitHub Pages CI/CD deployment on push to main
├── public/
│   ├── projects/
│   │   ├── csvdatalens.jpg      # CSV DataLens project preview
│   │   └── repolens.jpg         # RepoLens project preview
│   ├── favicon.svg              # Browser tab icon
│   ├── hero-poster.jpg          # CRT channel fallback poster image
│   ├── hero-video.mp4           # CRT channel 3 waterfall video
│   ├── logo-dark.svg            # Dark mode PS monogram SVG
│   ├── logo-light.svg           # Light mode PS monogram SVG
│   └── Parv_Shah_Resume.pdf     # Viewable & downloadable resume PDF
├── src/
│   ├── assets/
│   │   └── parv.jpg             # Profile photo
│   ├── components/
│   │   ├── AboutMe.jsx          # 01 / About: bio, location, languages & education
│   │   ├── Contact.jsx          # 05 / Contact: direct channels & inquiry form
│   │   ├── Experience.jsx       # 04 / Experience: work history & ML skills
│   │   ├── Footer.jsx           # Footer links & copyright
│   │   ├── Hero.jsx             # Landing hero, Resume menu & social links
│   │   ├── Icons.jsx            # Shared inline SVG icons
│   │   ├── LightDarkToggle.jsx  # Persistent light/dark theme switcher
│   │   ├── Navbar.jsx           # Fixed header, mobile drawer & search trigger
│   │   ├── Projects.jsx         # 03 / Projects: cards & detail/demo modal
│   │   ├── RetroCRT.jsx         # Interactive SVG + Canvas CRT television
│   │   ├── SearchModal.jsx      # Command palette search (Ctrl+K or /)
│   │   └── TechStack.jsx        # 02 / Skills: rolling category marquee
│   ├── App.css                  # Hero entrance & scrollbar utilities
│   ├── App.jsx                  # Root layout & section composition
│   ├── index.css                # Tailwind directives, CRT & marquee styles
│   └── main.jsx                 # React entry point
├── index.html                   # HTML shell, theme boot script & SEO meta tags
├── package.json                 # Dependencies & npm scripts
├── postcss.config.js            # PostCSS config
├── tailwind.config.js           # Custom palette, fonts & darkMode config
├── vercel.json                  # SPA rewrite rules for Vercel hosting
└── vite.config.js               # Vite config (base: '/Portfolio/')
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
   Open the local URL printed in the terminal (e.g. `http://localhost:5173/Portfolio/`).

4. **Build and preview for production:**
   ```bash
   npm run build
   npm run preview
   ```

---

## Deployment

### GitHub Pages (Automated)

Configured via `.github/workflows/deploy.yml` and `vite.config.js` (`base: '/Portfolio/'`):
- Pushing to `main` automatically runs `npm ci`, `npm run build`, and deploys `dist/` to GitHub Pages.

### Vercel

SPA route rewrites are configured in `vercel.json`. If deploying at the root domain (`/`) on Vercel instead of `/Portfolio/`, update `base` in `vite.config.js` accordingly.

---

## Contact & Links

- **GitHub:** [github.com/parvvcodes](https://github.com/parvvcodes)
- **LinkedIn:** [linkedin.com/in/parv-shah-778872305](https://www.linkedin.com/in/parv-shah-778872305/)
- **X (Twitter):** [x.com/parv_shah25853](https://x.com/parv_shah25853?s=11)
- **Email:** [shahparv100@gmail.com](mailto:shahparv100@gmail.com)
