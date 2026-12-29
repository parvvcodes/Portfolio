# Parv Shah — Portfolio

[![Deploy to GitHub Pages](https://github.com/parvvcodes/Portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/parvvcodes/Portfolio/actions/workflows/deploy.yml)
[![CI](https://github.com/parvvcodes/Portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/parvvcodes/Portfolio/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-68B98E.svg)](LICENSE)

Personal portfolio website of **Parv Shah** (`parvvcodes`), a third-year Computer Science student building data science, machine learning, and full-stack software solutions with Python, SQL, FastAPI, Node.js, and React.

- **Repository:** [github.com/parvvcodes/Portfolio](https://github.com/parvvcodes/Portfolio)
- **Live Site:** [parvvcodes.github.io/Portfolio](https://parvvcodes.github.io/Portfolio/)

---

## Key Features

- **Interactive Cursors (`SplashCursor.jsx`, `CustomCursor.jsx`):** WebGL2 fluid splash canvas paired with a smooth custom ring cursor for fine-pointer devices.
- **Fixed Navbar, Search Palette & Theme Toggle:** Top fixed navigation bar (`Navbar.jsx`) with active section tracking, slide-over mobile drawer with body scroll locking, persistent Light/Dark mode switcher (`LightDarkToggle.jsx`), and a keyboard-accessible command search modal (`SearchModal.jsx`, `Ctrl+K` or `/`).
- **Hero & Interactive Vintage CRT TV:** Responsive hero (`Hero.jsx`) featuring a centered mobile/tablet initial-viewport layout, two-column desktop layout, **View projects** and **Resume** (in-browser view / PDF download) actions, social links, and an interactive SVG + Canvas CRT television (`RetroCRT.jsx`) with:
  - 4 switchable channels (`Vice Sunset`, `Think · Build · Evolve`, `Forest Falls` video, `No Signal` static)
  - Picture presets (`Normal`, `High Contrast Retro`, `Bright Vivid`), scanlines toggle, and CRT power-off/on animations
- **01 / About (`AboutMe.jsx`):** Profile photo, location (`Ahmedabad, Gujarat, India`), languages (`English`, `Gujarati`, `Hindi`), narrative bio, education cards (`B.E. in Computer Science and Technology` at `LJ University`, CGPA `8.04 / 10`, Class XII, Class X), and IBM Coursera certifications.
- **02 / Skills (`TechStack.jsx`):** Continuous right-to-left rolling marquee grouped into 6 categories (`Languages`, `Frontend`, `Backend`, `Data Science`, `Database`, `Tools`) with Devicon icons and mobile-optimized pill sizing.
- **03 / Projects (`Projects.jsx`):** Featured project cards (`RepoLens — AI-Powered GitHub Repository Intelligence Platform`, `CSV-DataLens — CSV Data Analysis & Visualization Tool`, `PyTweet — A Twitter-Style Social Media Platform`) with tech badges, GitHub links, mobile swipe carousel, and `react-modal` detail views with a custom HTML5 video demo player.
- **04 / Experience (`Experience.jsx`):** Work experience card highlighting Python Developer internship work at Promount Technologies LLP (churn/loan default prediction models, market basket analysis, and end-to-end ML pipelines).
- **05 / Contact, Footer, Privacy & Security (`Contact.jsx`, `Footer.jsx`, `CookieConsent.jsx`, `privacy.html`, `apps-script/Code.gs`, `SECURITY.md`):** Direct contact links (email, phone, location), internship availability (`data science, machine learning, and full-stack software development`), validated Google Apps Script-backed inquiry form (`apps-script/Code.gs`) with honeypot spam guard, Cloudflare Turnstile verification support, server-side rate limiting, inline confirmation, quick footer navigation, region-aware GA4 cookie consent banner (`src/utils/analytics.js`), dedicated static Privacy Policy page (`public/privacy.html`), centralized URL/input sanitization (`src/utils/url.js`, `src/utils/validation.js`), and build-time Content Security Policy (`vite.config.js`).

---

## Tech Stack

- **Framework:** [React](https://react.dev/) (`^18.2.0`), `react-dom` (`^18.2.0`)
- **Build Tool:** [Vite](https://vitejs.dev/) (`^6.4.6`), `@vitejs/plugin-react` (`^4.2.1`)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) (`^3.4.19`), PostCSS (`^8.4.32`), Autoprefixer (`^10.7.1`)
- **Backend & Security:** Google Apps Script Web App (`apps-script/Code.gs`), Cloudflare Turnstile, build-time CSP (`vite.config.js`)
- **Modals & Effects:** `react-modal` (`^3.16.1`), WebGL2 fluid simulation (`SplashCursor.jsx`)
- **Icons & Typography:** Custom inline SVGs, Devicon CDN icons, Google Fonts (`Instrument Sans`, `JetBrains Mono`)

---

## Folder Structure

```text
Portfolio/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml       # Structured bug report template
│   │   └── config.yml           # Routes security issues privately to email
│   ├── workflows/
│   │   ├── ci.yml               # PR & branch CI checks (tests + production build)
│   │   └── deploy.yml           # GitHub Pages CI/CD deployment on push to main
│   ├── dependabot.yml           # Weekly npm & GitHub Actions dependency updates
│   └── PULL_REQUEST_TEMPLATE.md # Pull request verification checklist
├── apps-script/
│   └── Code.gs                  # Hardened Google Apps Script contact form backend
├── public/
│   ├── projects/
│   │   ├── csvdatalens.jpg      # CSV DataLens project preview
│   │   └── repolens.jpg         # RepoLens project preview
│   ├── videos/
│   │   ├── csv-datalens.mp4     # CSV DataLens walkthrough demo video
│   │   └── repolens.mp4         # RepoLens walkthrough demo video
│   ├── 404.css                  # Stylesheet for custom static 404 page
│   ├── 404.html                 # Custom static 404 page
│   ├── favicon.svg              # Browser tab icon
│   ├── ga-init.js               # External GA4 loader (CSP-friendly, consent-gated)
│   ├── hero-poster.jpg          # CRT channel fallback poster image
│   ├── hero-video.mp4           # CRT channel 3 waterfall video
│   ├── logo-dark.svg            # Dark mode PS monogram SVG (used in 404.html)
│   ├── og-image.jpg             # Branded 1200x630 Open Graph / Twitter share image
│   ├── og-image.png             # High-res 1200x630 PNG master share image
│   ├── Parv_Shah_Resume.pdf     # Viewable & downloadable resume PDF
│   ├── privacy.css              # Stylesheet for static Privacy Policy page
│   ├── privacy.html             # Static Privacy Policy page
│   ├── robots.txt               # Search crawler rules
│   ├── sitemap.xml              # Site map for GitHub Pages URL
│   └── theme-init.js            # External theme boot script (CSP-friendly)
├── src/
│   ├── assets/
│   │   └── parv.jpg             # Profile photo
│   ├── components/
│   │   ├── AboutMe.jsx          # 01 / About: bio, location, languages, education & certifications
│   │   ├── Contact.jsx          # 05 / Contact: direct channels & inquiry form
│   │   ├── CookieConsent.jsx    # Region-aware GA4 analytics consent banner
│   │   ├── CustomCursor.jsx     # Custom fine-pointer ring cursor
│   │   ├── Experience.jsx       # 04 / Experience: work history & ML skills
│   │   ├── Footer.jsx           # Footer links, privacy link, cookie trigger & copyright
│   │   ├── Hero.jsx             # Landing hero, Resume menu & social links
│   │   ├── Icons.jsx            # Shared inline SVG icons
│   │   ├── LightDarkToggle.jsx  # Persistent light/dark theme switcher
│   │   ├── Navbar.jsx           # Fixed header, mobile drawer & search trigger
│   │   ├── Projects.jsx         # 03 / Projects: cards & detail/demo modal
│   │   ├── RetroCRT.jsx         # Interactive SVG + Canvas CRT television
│   │   ├── SearchModal.jsx      # Command palette search (Ctrl+K or /)
│   │   ├── SplashCursor.css     # Styles for WebGL fluid cursor canvas
│   │   ├── SplashCursor.jsx     # Interactive WebGL2 fluid splash cursor
│   │   └── TechStack.jsx        # 02 / Skills: rolling category marquee
│   ├── utils/
│   │   ├── analytics.js         # Consent storage & GA4 event tracking helpers
│   │   ├── scrollLock.js        # Shared body scroll lock & position restore helper
│   │   ├── url.js               # URL protocol sanitization & safe external link helpers
│   │   └── validation.js        # Contact form input & server error sanitization
│   ├── App.jsx                  # Root layout & section composition
│   ├── index.css                # Tailwind directives, CRT, hero & marquee styles
│   └── main.jsx                 # React entry point
├── tests/
│   └── security.test.mjs        # Security unit tests (validation, URLs, Apps Script)
├── .env.example                 # Public Vite environment variable template
├── .gitattributes               # Cross-platform line-ending & binary file rules
├── index.html                   # HTML shell & SEO/OG meta tags
├── LICENSE                      # MIT License
├── package.json                 # Dependencies & npm scripts
├── postcss.config.js            # PostCSS config
├── SECURITY.md                  # Security architecture, Turnstile & Apps Script setup
├── tailwind.config.js           # Custom palette, fonts & darkMode config
└── vite.config.js               # Vite config (base: '/Portfolio/') & build-time CSP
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

3. **Configure optional environment variables:**
   Copy `.env.example` to `.env.local` if testing Cloudflare Turnstile or a custom Apps Script deployment locally:
   ```bash
   cp .env.example .env.local
   ```
   *(Never put `TURNSTILE_SECRET_KEY` or private credentials in any `VITE_*` variable; secrets belong in Google Apps Script Script Properties. See [SECURITY.md](SECURITY.md) for full setup instructions.)*

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed in the terminal (e.g. `http://localhost:5173/Portfolio/`).

5. **Run security tests & production build:**
   ```bash
   npm test
   npm run build
   npm run preview
   ```

---

## Deployment & Security

### GitHub Pages (Automated)

Configured via `.github/workflows/deploy.yml` and `vite.config.js` (`base: '/Portfolio/'`):
- Pushing to `main` automatically runs `npm ci`, `npm run build`, and deploys `dist/` to GitHub Pages.
- Optional repository variables (`VITE_TURNSTILE_SITE_KEY`, `VITE_CONTACT_SCRIPT_URL`) under **Settings -> Secrets and variables -> Actions -> Variables** are injected at build time.
- See [SECURITY.md](SECURITY.md) for Cloudflare Turnstile setup, Google Apps Script Script Properties, Content Security Policy details, and GitHub Pages header limitations.

---

## Contact & Links

- **GitHub:** [github.com/parvvcodes](https://github.com/parvvcodes)
- **LinkedIn:** [linkedin.com/in/parv-shah-778872305](https://www.linkedin.com/in/parv-shah-778872305/)
- **X (Twitter):** [x.com/parv_shah25853](https://x.com/parv_shah25853?s=11)
- **Email:** [shahparv100@gmail.com](mailto:shahparv100@gmail.com)

---

## License

Licensed under the [MIT License](LICENSE).
