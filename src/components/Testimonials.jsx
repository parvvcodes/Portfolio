/**
 * [PLACEHOLDER TEMPLATE — NOT RENDERED IN App.jsx YET]
 *
 * Replace the placeholder entries below with real, permissioned recommendations
 * (for example, from Promount Technologies LLP, Meru Fintech, or clients)
 * before importing and rendering <Testimonials /> in src/App.jsx.
 *
 * Do not add review-star structured data (AggregateRating / Review schema)
 * for self-published testimonials.
 */

const placeholderTestimonials = [
  {
    id: 'placeholder-1',
    quote: '[PLACEHOLDER: Paste verified recommendation quote here with permission.]',
    author: '[PLACEHOLDER: Recommender Name]',
    role: '[PLACEHOLDER: Title / Role, Promount Technologies LLP]',
  },
  {
    id: 'placeholder-2',
    quote: '[PLACEHOLDER: Paste verified recommendation quote here with permission.]',
    author: '[PLACEHOLDER: Recommender Name]',
    role: '[PLACEHOLDER: Title / Role, Meru Fintech]',
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="w-full py-12 sm:py-16 lg:py-24 border-t-4 border-[#68B98E] bg-transparent"
    >
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-mono text-ink-muted dark:text-ink-dark-muted mb-2 tabular-nums">
            Recommendations
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-ink-primary dark:text-ink-dark-primary">
            What colleagues say
          </h2>
          <p className="text-sm sm:text-base text-ink-secondary dark:text-ink-dark-secondary mt-2 max-w-[36rem]">
            [PLACEHOLDER: Replace with a brief intro once real recommendations are added]
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {placeholderTestimonials.map((item) => (
            <figure
              key={item.id}
              className="p-5 sm:p-6 rounded-xl bg-light-surface/65 dark:bg-black/20 backdrop-blur-[2px] border border-light-border dark:border-dark-border flex flex-col justify-between gap-5"
            >
              <blockquote className="text-sm sm:text-base text-ink-secondary dark:text-ink-dark-secondary leading-relaxed">
                {item.quote}
              </blockquote>

              <figcaption className="pt-4 border-t border-light-border dark:border-dark-border">
                <p className="text-sm font-medium text-ink-primary dark:text-ink-dark-primary">
                  {item.author}
                </p>
                <p className="text-xs font-mono text-ink-muted dark:text-ink-dark-muted mt-0.5">
                  {item.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
