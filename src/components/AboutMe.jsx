import profilePic from '../assets/parv.jpg';
import { GitHubIcon, LinkedInIcon, XIcon, MailIcon, GlobeIcon, MapPinIcon } from './Icons.jsx';

const education = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'LJ Institute of Engineering and Technology',
    period: '2024 – 2028',
    result: 'SPI: 8.04 / 10.0',
    note: 'Cumulative through Semester 4',
    current: true,
  },
  {
    degree: 'Higher Secondary Certificate (Class XII — GSEB)',
    institution: 'Navkar Public School',
    period: '2024',
    result: 'Grade: B2',
    current: false,
  },
  {
    degree: 'Secondary School Certificate (Class X — GSEB)',
    institution: 'Nirman High School',
    period: '2022',
    result: 'Grade: B1',
    current: false,
  },
];

const languages = ['English', 'Gujarati', 'Hindi'];

export default function AboutMe() {
  return (
    <section
      id="about"
      className="w-full py-12 sm:py-16 lg:py-24 border-t-4 border-[#68B98E]"
    >
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-mono text-ink-muted dark:text-ink-dark-muted mb-2 tabular-nums">
            01 / About
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink-primary dark:text-ink-dark-primary">
            Background &amp; Education
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Portrait & Quick Facts */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-1.5 rounded-2xl bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border w-full max-w-[320px] mx-auto lg:mx-0 lg:max-w-[280px]">
              <div className="rounded-xl overflow-hidden aspect-square bg-light-elevated dark:bg-dark-elevated">
                <img
                  src={profilePic}
                  alt="Portrait of Parv Shah"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="p-4 rounded-xl bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border space-y-3 w-full max-w-[320px] mx-auto lg:mx-0 lg:max-w-[280px]">
              <div className="flex items-center gap-2.5 text-sm text-ink-secondary dark:text-ink-dark-secondary">
                <MapPinIcon className="w-4 h-4 shrink-0 text-ink-muted dark:text-ink-dark-muted" />
                <span>Ahmedabad, Gujarat, India</span>
              </div>

              <div className="flex items-start gap-2.5 text-sm text-ink-secondary dark:text-ink-dark-secondary">
                <GlobeIcon className="w-4 h-4 shrink-0 mt-0.5 text-ink-muted dark:text-ink-dark-muted" />
                <span>Languages: {languages.join(', ')}</span>
              </div>

              <div className="pt-2 border-t border-light-border dark:border-dark-border flex items-center gap-2.5">
                <a
                  href="https://github.com/parvvcodes"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="group w-11 h-11 sm:w-9 sm:h-9 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
                >
                  <GitHubIcon className="w-4 h-4 transition-colors duration-200 ease-craft group-hover:text-[#181717] dark:group-hover:text-[#FFFFFF] group-focus-visible:text-[#181717] dark:group-focus-visible:text-[#FFFFFF]" />
                </a>
                <a
                  href="https://www.linkedin.com/in/parv-shah-778872305/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="group w-11 h-11 sm:w-9 sm:h-9 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
                >
                  <LinkedInIcon className="w-4 h-4 transition-colors duration-200 ease-craft group-hover:text-[#0A66C2] group-focus-visible:text-[#0A66C2]" />
                </a>
                <a
                  href="https://x.com/parv_shah25853?s=11"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X Profile"
                  className="group w-11 h-11 sm:w-9 sm:h-9 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
                >
                  <XIcon className="w-4 h-4 transition-colors duration-200 ease-craft group-hover:text-[#000000] dark:group-hover:text-[#FFFFFF] group-focus-visible:text-[#000000] dark:group-focus-visible:text-[#FFFFFF]" />
                </a>
                <a
                  href="mailto:shahparv100@gmail.com"
                  aria-label="Email Parv Shah"
                  className="group w-11 h-11 sm:w-9 sm:h-9 rounded-lg border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg text-ink-secondary dark:text-ink-dark-secondary hover:bg-light-elevated dark:hover:bg-dark-elevated transition-colors duration-200 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent dark:focus-visible:ring-accent-dark"
                >
                  <MailIcon className="w-4 h-4 transition-colors duration-200 ease-craft group-hover:text-[#EA4335] group-focus-visible:text-[#EA4335]" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Education Table */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-3">
              <h3 className="text-lg sm:text-xl font-medium text-ink-primary dark:text-ink-dark-primary">
                Computer Science student building practical software and applied ML
              </h3>
              <p className="text-sm sm:text-base text-ink-secondary dark:text-ink-dark-secondary leading-relaxed max-w-[40rem]">
                I specialize in transforming complex datasets and repository histories into clear, practical software. Through my coursework, internships, and personal projects, I have built end-to-end machine learning pipelines in Python, RESTful APIs with FastAPI, and responsive web interfaces in React.
              </p>
            </div>

            {/* Education List */}
            <div className="rounded-xl bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border divide-y divide-light-border dark:divide-dark-border overflow-hidden">
              {education.map((item) => (
                <div
                  key={item.degree}
                  className="p-5 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-6"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      {item.current && (
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-accent dark:bg-accent-dark shrink-0"
                          aria-hidden="true"
                        />
                      )}
                      <h4 className="text-sm sm:text-base font-medium text-ink-primary dark:text-ink-dark-primary">
                        {item.degree}
                      </h4>
                    </div>
                    <p className="text-[13px] text-ink-secondary dark:text-ink-dark-secondary">
                      {item.institution}
                    </p>
                    <p className="text-xs font-mono tabular-nums text-ink-primary dark:text-ink-dark-primary pt-1">
                      {item.result}
                      {item.note && (
                        <span className="text-ink-muted dark:text-ink-dark-muted font-sans ml-2">
                          ({item.note})
                        </span>
                      )}
                    </p>
                  </div>

                  <span className="text-xs font-mono tabular-nums text-ink-muted dark:text-ink-dark-muted whitespace-nowrap shrink-0">
                    {item.period}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
