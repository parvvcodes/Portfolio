
import { useSpring, animated, useTrail } from '@react-spring/web';
import { useInView } from 'react-intersection-observer';

const skillsData = {
  'Languages': [
    { name: 'Python', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { name: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { name: 'SQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' }
  ],
  'Frontend': [
    { name: 'React.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { name: 'HTML5', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { name: 'CSS3', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { name: 'Tailwind', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' }
  ],
  'Backend': [
    { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { name: 'Django', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg' },
    { name: 'FastAPI', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg' },
    { name: 'REST API', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/swagger/swagger-original.svg' }
  ],
  'Data Science': [
    { name: 'NumPy', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
    { name: 'Pandas', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
    { name: 'Scikit-learn', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg' },
    { name: 'Matplotlib', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/matplotlib/matplotlib-original.svg' }
  ],
  'Database': [
    { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
    { name: 'MongoDB', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    { name: 'MySQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
    { name: 'SQLite', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg' }
  ],
  'Tools': [
    { name: 'Git', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    { name: 'GitHub', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
    { name: 'VS Code', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
    { name: 'Jupyter Notebook', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg' }
  ]
};

export default function TechStack() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  const headerSpring = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0px)' : 'translateY(-20px)',
    config: { tension: 200, friction: 30 }
  });

  return (
    <section id="tech" ref={ref} className="min-h-screen py-16 sm:py-20 lg:py-24 bg-light-bg dark:bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20">
        <animated.div style={headerSpring}>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-900 dark:text-white">
            Technologies <span className="text-gray-600 dark:text-gray-400">I Work With</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-10 sm:mb-16">
            Technologies and tools I use to build amazing products
          </p>
        </animated.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-10 sm:mb-12">
        {Object.entries(skillsData).map(([category, skills], idx) => (
          <SkillCategory 
            key={category} 
            category={category} 
            skills={skills} 
            delay={idx * 100}
            inView={inView}
          />
        ))}
      </div>

      <animated.div 
        style={useSpring({
          opacity: inView ? 1 : 0,
          transform: inView ? 'translateY(0px)' : 'translateY(30px)',
          delay: 600,
          config: { tension: 200, friction: 30 }
        })}
        className="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-2xl p-5 sm:p-8 shadow-sm hover:border-gray-900 dark:hover:border-white transition-colors"
      >
        <div className="flex items-center gap-3 mb-4 sm:mb-6">
          <svg className="w-6 h-6 shrink-0 text-gray-900 dark:text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white font-mono">Relevant Coursework</h3>
        </div>
        <div className="flex flex-wrap gap-2.5 sm:gap-3">
          {['Data Structures & Algorithms', 'Database Management System', 'Advanced Calculus'].map(course => (
            <span 
              key={course} 
              className="px-3.5 py-2 sm:px-4 bg-gray-50 dark:bg-dark-elevated text-gray-700 dark:text-gray-300 rounded-lg font-mono text-xs sm:text-sm border border-gray-200 dark:border-dark-border hover:border-gray-900 dark:hover:border-white transition-colors"
            >
              {course}
            </span>
          ))}
        </div>
      </animated.div>
      </div>
    </section>
  );
}

function SkillCategory({ category, skills, delay, inView }) {
  const trail = useTrail(skills.length, {
    opacity: inView ? 1 : 0,
    transform: inView ? 'scale(1)' : 'scale(0.9)',
    delay: delay,
    config: { tension: 250, friction: 25 }
  });

  return (
    <div className="bg-white dark:bg-dark-surface border border-gray-200 dark:border-dark-border rounded-xl p-4 sm:p-6 hover:border-gray-900 dark:hover:border-white transition-all duration-300 group shadow-sm hover:shadow-md">
      <div className="flex items-center gap-2 mb-4 sm:mb-6 pb-3 border-b border-gray-200 dark:border-dark-border">
        <div className="w-2 h-2 bg-gray-900 dark:bg-white rounded-full group-hover:animate-pulse"></div>
        <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white font-mono">
          {category}
        </h3>
      </div>
      
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {trail.map((style, idx) => (
          <animated.div
            key={skills[idx].name}
            style={style}
            className="flex flex-col items-center p-3 rounded-lg bg-gray-50 dark:bg-dark-elevated hover:bg-gray-100 dark:hover:bg-dark-border transition-all group/item cursor-pointer"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 mb-2 flex items-center justify-center group-hover/item:scale-110 transition-transform">
              <img
                src={skills[idx].logo}
                alt={skills[idx].name}
                className="w-full h-full object-contain transition-all"
              />
            </div>
            <span className="text-gray-700 dark:text-gray-300 text-xs font-mono text-center break-words">
              {skills[idx].name}
            </span>
          </animated.div>
        ))}
      </div>
    </div>
  );
}
