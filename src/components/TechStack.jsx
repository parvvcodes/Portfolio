function SqlOutlineIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
      <path d="M4.5 5.5v13c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-13" />
      <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
    </svg>
  );
}

const skillsData = {
  Languages: [
    { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'SQL', icon: SqlOutlineIcon },
  ],
  Frontend: [
    { name: 'React.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'Tailwind', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  ],
  Backend: [
    { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Express.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', invertDark: true },
    { name: 'FastAPI', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
    { name: 'REST API', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg' },
  ],
  'Data Science': [
    { name: 'NumPy', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
    { name: 'Pandas', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg', invertDark: true },
    { name: 'Scikit-learn', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg' },
    { name: 'Matplotlib', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg' },
  ],
  Database: [
    { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
    { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', boostDark: true },
    { name: 'SQLite', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg', boostDark: true },
  ],
  Tools: [
    { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    { name: 'GitHub', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', invertDark: true },
    { name: 'VS Code', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
    { name: 'Jupyter Notebook', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg' },
  ],
};

const categoryEntries = Object.entries(skillsData);

function SkillPill({ skill }) {
  const SqlIcon = skill.icon;

  return (
    <div className="px-2.5 py-1.5 text-xs md:px-3 md:py-1.5 md:text-sm rounded-lg bg-light-bg/50 dark:bg-black/20 border border-light-border dark:border-dark-border inline-flex items-center gap-2 shrink-0 whitespace-nowrap">
      {SqlIcon ? (
        <SqlIcon className="w-4 h-4 shrink-0 text-[#0284C7] dark:text-[#38BDF8]" />
      ) : (
        <img
          src={skill.logo}
          alt=""
          decoding="async"
          aria-hidden="true"
          className={`w-4 h-4 object-contain shrink-0 ${
            skill.invertDark ? 'dark:invert' : ''
          } ${skill.boostDark ? 'dark:brightness-110' : ''}`}
        />
      )}
      <span className="font-mono text-ink-primary dark:text-ink-dark-primary whitespace-nowrap">
        {skill.name}
      </span>
    </div>
  );
}

function CategoryCardGroup({ hidden = false }) {
  return (
    <div
      className="flex flex-nowrap items-stretch gap-5 shrink-0"
      aria-hidden={hidden || undefined}
    >
      {categoryEntries.map(([category, skills]) => (
        <div
          key={category}
          className="w-max shrink-0 p-4 md:p-5 rounded-xl bg-light-surface/65 dark:bg-black/20 backdrop-blur-[2px] border border-light-border dark:border-dark-border hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors duration-200 flex flex-col"
        >
          <div className="flex items-center justify-between gap-6 pb-3 mb-3.5 border-b border-light-border dark:border-dark-border">
            <h3 className="text-sm font-medium text-ink-primary dark:text-ink-dark-primary whitespace-nowrap">
              {category}
            </h3>
            <span className="text-xs font-mono tabular-nums text-ink-muted dark:text-ink-dark-muted">
              {skills.length}
            </span>
          </div>

          <div className="flex flex-nowrap items-center gap-2 md:gap-2.5 whitespace-nowrap">
            {skills.map((skill) => (
              <SkillPill key={skill.name} skill={skill} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function TechStack() {
  return (
    <section
      id="skills"
      className="w-full py-12 sm:py-16 lg:py-24 border-t-4 border-[#68B98E] bg-transparent overflow-x-hidden"
    >
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-mono text-ink-muted dark:text-ink-dark-muted mb-2 tabular-nums">
            02 / Skills
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink-primary dark:text-ink-dark-primary">
            Technical stack
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary dark:text-ink-dark-secondary mt-2 max-w-[36rem]">
            Core languages, frameworks, and tools powering my web and ML projects
          </p>
        </div>
      </div>

      {/* Right-to-Left Rolling Category Banner */}
      <div
        role="region"
        aria-label="Technical stack categories"
        className="tech-marquee-row tech-marquee-mask w-full overflow-x-hidden"
      >
        <div className="tech-marquee-track flex flex-nowrap items-stretch gap-5 w-max pr-5">
          <CategoryCardGroup />
          <CategoryCardGroup hidden />
        </div>
      </div>
    </section>
  );
}
