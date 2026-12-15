import { Link } from 'react-router-dom';
import { CARD } from './SectionHeading';
import { SkeletonGrid, ErrorBanner } from '../common/LoadingState';

export function FaqsPreview({ faqs, faqsLoading, faqsError, reloadFaqs }) {
  const faqsErrorBanner = faqsError ? (
    <ErrorBanner message={faqsError.message} onRetry={reloadFaqs} />
  ) : null;

  const featuredFaqs = faqs.filter((f) => f.featured).slice(0, 3);

  return (
    <section aria-labelledby="home-faqs" className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="text-label-sm uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
          COMMON QUESTIONS
        </span>
        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg tracking-wide uppercase">
          FAQs
        </h2>
      </div>
      <div>
        {faqsLoading && !faqs.length ? (
          <SkeletonGrid count={3} cols="grid-cols-1 md:grid-cols-3 gap-5" />
        ) : faqsErrorBanner ? (
          faqsErrorBanner
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {featuredFaqs.length === 0 ? (
              <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                No FAQs available.
              </p>
            ) : (
              featuredFaqs.map((faq) => (
                <article key={faq.id} className={CARD}>
                  <div className="p-5 flex flex-col gap-2 flex-1">
                    <span className="text-label-sm uppercase text-light-crimson-text dark:text-dark-crimson-text">
                      {faq.category}
                    </span>
                    <h3 className="font-title text-title-lg line-clamp-2">{faq.question}</h3>
                    <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-4">
                      {faq.answer}
                    </p>
                    <Link
                      to="/faqs"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-light-on-surface dark:text-dark-on-surface font-body text-label-md font-medium hover:bg-primary/15 hover:border-primary transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary mt-auto w-fit"
                    >
                      View All FAQs
                    </Link>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}
