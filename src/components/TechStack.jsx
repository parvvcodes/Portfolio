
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
    <section id="tech" ref={ref} className="min-h-screen py-24 bg-light-bg dark:bg-dark-bg">
      <div className="px-6 md:px-12 lg:pl-28 lg:pr-24">
        <animated.div style={headerSpring}>
          <h2 className="text-5xl md:text-6xl font-bold mb-4 text-gray-900 dark:text-white">
            Technologies <span className="text-gray-600 dark:text-gray-400">I Work With</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-16 text-lg">
            Technologies and tools I use to build amazing products
          </p>
        </animated.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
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
        className="bg-gradient-to-br from-light-card to-light-elevated dark:from-dark-card dark:to-dark-elevated border border-accent-primary/20 dark:border-accent-primaryDark/20 rounded-2xl p-8 shadow-lg hover:shadow-accent-primary/10 transition-all"
      >
        <div className="flex items-center gap-3 mb-6">
          <svg className="w-6 h-6 text-accent-primary dark:text-accent-primaryDark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <h3 className="text-xl font-bold text-accent-primary dark:text-accent-primaryDark font-mono">Relevant Coursework</h3>
        </div>
        <div className="flex flex-wrap gap-3">
          {['Data Structures & Algorithms', 'Database Management System', 'Advanced Calculus'].map(course => (
            <span 
              key={course} 
              className="px-4 py-2 bg-light-elevated dark:bg-dark-bg/60 text-textLight-secondary dark:text-text-secondary rounded-lg font-mono text-sm border border-border-light dark:border-border-dark hover:border-accent-primary dark:hover:border-accent-primaryDark hover:text-accent-primary dark:hover:text-accent-primaryDark transition-all"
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
    <div className="bg-light-card dark:bg-dark-card border border-border-light dark:border-border-dark rounded-xl p-6 hover:border-accent-primary dark:hover:border-accent-primaryDark/30 transition-all duration-300 group shadow-sm hover:shadow-md">
      <div className="flex items-center gap-2 mb-6 pb-3 border-b border-border-light dark:border-border-dark">
        <div className="w-2 h-2 bg-accent-primary dark:bg-accent-primaryDark rounded-full group-hover:animate-pulse"></div>
        <h3 className="text-lg font-bold text-textLight-heading dark:text-text-heading font-mono">
          {category}
        </h3>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        {trail.map((style, idx) => (
          <animated.div
            key={skills[idx].name}
            style={style}
            className="flex flex-col items-center p-3 rounded-lg bg-light-elevated dark:bg-dark-bg/40 hover:bg-light-bg dark:hover:bg-dark-elevated transition-all group/item cursor-pointer"
          >
            <div className="w-12 h-12 mb-2 flex items-center justify-center group-hover/item:scale-110 transition-transform">
              <img
                src={skills[idx].logo}
                alt={skills[idx].name}
                className="w-full h-full object-contain transition-all"
              />
            </div>
            <span className="text-textLight-secondary dark:text-text-secondary text-xs font-mono text-center group-hover/item:text-accent-primary dark:group-hover/item:text-accent-primaryDark transition-colors">
              {skills[idx].name}
            </span>
          </animated.div>
        ))}
      </div>
    </div>
  );
}
