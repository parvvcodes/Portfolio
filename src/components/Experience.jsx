import { MapPinIcon } from './Icons.jsx';

const experiences = [
  {
    company: 'Promount Technologies LLP',
    role: 'Python Developer',
    duration: '18 June 2026 – 18 September 2026',
    location: 'Ahmedabad, Gujarat',
    highlights: [
      'Built and evaluated churn prediction and loan default prediction models using Logistic Regression, Decision Tree, Random Forest, and XGBoost, comparing model performance across approaches.',
      'Performed market basket analysis to uncover product association patterns, applying data preprocessing and feature engineering to prepare real-world datasets for modelling.',
      'Applied the end-to-end machine learning pipeline — data preprocessing, feature selection, model training, and evaluation — across multiple classification and prediction tasks using Python and Scikit-learn.',
    ],
    skills: [
      'Python',
      'Scikit-learn',
      'XGBoost',
      'Logistic Regression',
      'Decision Tree',
      'Random Forest',
      'Market Basket Analysis',
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="w-full py-12 sm:py-16 lg:py-24 border-t border-light-border dark:border-dark-border"
    >
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-mono text-ink-muted dark:text-ink-dark-muted mb-2 tabular-nums">
            04 / Experience
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink-primary dark:text-ink-dark-primary">
            Work experience
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary dark:text-ink-dark-secondary mt-2 max-w-[36rem]">
            Hands-on experience building machine learning pipelines and predictive models
          </p>
        </div>

        <div className="space-y-4">
          {experiences.map((exp, idx) => (
            <article
              key={idx}
              className="p-4 sm:p-6 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border grid grid-cols-1 md:grid-cols-12 gap-6"
            >
              {/* Left Meta Column */}
              <div className="md:col-span-4 space-y-2">
                <h3 className="text-base font-medium text-ink-primary dark:text-ink-dark-primary">
                  {exp.company}
                </h3>
                <p className="text-xs font-mono tabular-nums text-ink-secondary dark:text-ink-dark-secondary">
                  {exp.duration}
                </p>
                <p className="text-xs text-ink-muted dark:text-ink-dark-muted flex items-center gap-1.5 pt-0.5">
                  <MapPinIcon className="w-4 h-4 shrink-0" />
                  <span>{exp.location}</span>
                </p>
              </div>

              {/* Right Details Column */}
              <div className="md:col-span-8 space-y-4">
                <h4 className="text-lg font-medium text-ink-primary dark:text-ink-dark-primary">
                  {exp.role}
                </h4>

                <ul className="space-y-2.5 text-sm text-ink-secondary dark:text-ink-dark-secondary leading-relaxed">
                  {exp.highlights.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-accent dark:bg-accent-dark mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 rounded bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border text-xs font-mono text-ink-secondary dark:text-ink-dark-secondary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
