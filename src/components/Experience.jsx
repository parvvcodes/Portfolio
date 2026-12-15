import { useInView } from 'react-intersection-observer';
import { useSpring, animated } from '@react-spring/web';

const experiences = [
  {
    company: 'Promount Technologies LLP',
    role: 'Python Developer',
    duration: '18 June 2026 – 18 September 2026',
    location: 'Ahmedabad, Gujarat',
    highlights: [
      'Built and evaluated churn prediction and loan default prediction models using Logistic Regression, Decision Tree, Random Forest, and XGBoost, comparing model performance across approaches.',
      'Performed market basket analysis to uncover product association patterns, applying data preprocessing and feature engineering to prepare real-world datasets for modelling.',
      'Applied the end-to-end machine learning pipeline — data preprocessing, feature selection, model training, and evaluation — across multiple classification and prediction tasks using Python and Scikit-learn.'
    ],
    skills: ['Python', 'Scikit-learn', 'XGBoost', 'Logistic Regression', 'Decision Tree', 'Random Forest', 'Market Basket Analysis']
  }
];

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true });

  const fadeIn = useSpring({
    opacity: inView ? 1 : 0,
    transform: inView ? 'translateY(0px)' : 'translateY(40px)',
    config: { tension: 200, friction: 30 }
  });

  return (
    <section id="experience" ref={ref} className="min-h-screen flex items-center py-16 sm:py-20 lg:py-24 bg-light-bg dark:bg-dark-bg">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-14 xl:px-20">
        <animated.div style={fadeIn} className="max-w-5xl">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-gray-900 dark:text-white">
            Work <span className="text-gray-600 dark:text-gray-400">Experience</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 dark:text-gray-400 mb-10 sm:mb-16">
            Hands-on experience building machine learning pipelines and predictive models
          </p>

          <div className="relative">
            <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-dark-border" />

            {experiences.map((exp, idx) => (
              <div key={idx} className="relative mb-8 last:mb-0 md:ml-20">
                <div className="hidden md:block absolute -left-[4.5rem] top-8 w-4 h-4 bg-gray-900 dark:bg-white rounded-full border-4 border-white dark:border-dark-bg" />

                <div className="p-4 sm:p-6 md:p-8 bg-white dark:bg-dark-surface rounded-2xl border border-gray-200 dark:border-dark-border hover:border-gray-900 dark:hover:border-white transition-colors shadow-sm hover:shadow-xl">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5 sm:mb-6">
                    <div className="min-w-0">
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white break-words">
                        {exp.role}
                      </h3>
                      <p className="text-base sm:text-lg font-semibold text-gray-700 dark:text-gray-300 mt-1 break-words">
                        {exp.company}
                      </p>
                    </div>

                    <div className="md:text-right shrink-0">
                      <span className="inline-block max-w-full px-3 py-1 bg-gray-100 dark:bg-dark-elevated rounded-lg text-xs font-mono text-gray-900 dark:text-white border border-gray-200 dark:border-dark-border break-words">
                        {exp.duration}
                      </span>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mt-2 flex items-center md:justify-end gap-1.5">
                        <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {exp.location}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-6 text-sm sm:text-base">
                    {exp.highlights.map((item, i) => (
                      <li key={i} className="flex items-start text-gray-600 dark:text-gray-400 leading-relaxed">
                        <span className="text-gray-900 dark:text-white mr-3 mt-1 shrink-0">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-gray-100 dark:bg-dark-elevated text-gray-700 dark:text-gray-300 rounded-lg text-xs font-mono border border-gray-200 dark:border-dark-border"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </animated.div>
      </div>
    </section>
  );
}
