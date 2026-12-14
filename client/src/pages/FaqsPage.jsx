import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useFetch } from '../hooks/useFetch';
import { ErrorBanner } from '../components/common/LoadingState';
import { getFaqs, getEnquiryTopics, submitQuestion } from '../services/community';
import { isPublicApiEnabled } from '../config/publicApiFlag';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INPUT_CLASS =
  'w-full px-4 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none';

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 3) errors.name = 'Please enter your name.';
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.question.trim().length < 10)
    errors.question = 'Please write a question of at least 10 characters.';
  return errors;
}

export default function FaqsPage() {
  useDocumentTitle('FAQs');
  const { data, loading, error, reload } = useFetch(() => getFaqs(), []);
  const faqs = data?.faqs || [];

  const [values, setValues] = useState({ name: '', email: '', topic: 'General', question: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  const update = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    setSubmitted(false);
    setShowPreview(false);
    setSubmitError(null);
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      setShowPreview(false);
      return;
    }
    setSubmitError(null);
    setShowPreview(false);
    setSubmitted(false);
    if (!isPublicApiEnabled()) {
      setShowPreview(true);
      return;
    }
    setIsSending(true);
    try {
      await submitQuestion({
        name: values.name.trim(),
        email: values.email.trim(),
        topic: values.topic,
        question: values.question.trim(),
      });
      setSubmitted(true);
      setValues({ name: '', email: '', topic: 'General', question: '' });
    } catch (err) {
      setSubmitError(err.message || 'Submission failed. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  const fieldError = (name) =>
    errors[name] ? (
      <span role="alert" className="text-body-sm text-error">
        {errors[name]}
      </span>
    ) : null;

  if (error) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-4xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-10">
          <BackChevron fallbackTo="/" className="-mb-6" />
          <ErrorBanner message={error.message} onRetry={reload} />
        </main>
      </PageShell>
    );
  }

  if (loading) {
    return (
      <PageShell>
        <main className="relative z-10 flex-1 max-w-4xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-10">
          <BackChevron fallbackTo="/" className="-mb-6" />
          <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 md:p-8 flex flex-col gap-4">
            <div className="h-4 w-24 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
            <div className="h-4 w-1/2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high" />
          </div>
        </main>
      </PageShell>
    );
  }

  const enquiryTopics = getEnquiryTopics();

  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-4xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-10">
        <BackChevron fallbackTo="/" className="-mb-6" />

        <section className="flex flex-col gap-3">
          <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
            COMMON QUESTIONS
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg tracking-wide">
            FREQUENTLY ASKED QUESTIONS
          </h1>
          <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Answers to common questions about Wushu, Taolu and Sanda disciplines, joining a dojo in
            Balangir, and participating in competitions.
          </p>
        </section>

        <section className="flex flex-col gap-3" aria-label="Frequently asked questions">
          {faqs.map((faq, idx) => (
            <details
              key={faq.id}
              open={idx === 0}
              className="faq-item group rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container"
            >
              <summary className="flex items-center justify-between gap-4 p-5 cursor-pointer list-none focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-md">
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {faq.question}
                </span>
                <span
                  className="material-symbols-outlined text-light-crimson-text dark:text-dark-crimson-text transition-transform duration-state-change group-open:rotate-180 shrink-0"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </summary>
              <div className="px-5 pb-5 pt-2 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
                {faq.category && (
                  <span className="text-label-sm uppercase tracking-wider text-light-crimson-text dark:text-dark-crimson-text">
                    {faq.category}
                  </span>
                )}
                <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {faq.answer}
                </p>
              </div>
            </details>
          ))}
          {faqs.length === 0 && (
            <section className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-8 sm:p-12 text-center flex flex-col items-center gap-3">
              <span
                className="material-symbols-outlined text-4xl text-light-crimson-text dark:text-dark-crimson-text"
                aria-hidden="true"
              >
                format_quote
              </span>
              <p className="text-body-lg text-light-on-surface dark:text-dark-on-surface">
                Testimonials from this category will appear here once approved.
              </p>
            </section>
          )}
        </section>

        <section
          aria-labelledby="enquiry-heading"
          className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div className="flex flex-col gap-2 max-w-xl">
            <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
              STILL HAVE QUESTIONS?
            </span>
            <h2 id="enquiry-heading" className="font-headline text-headline-lg tracking-wide">
              HAVE AN ENQUIRY?
            </h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Reach out to the Balangir District Wushu Association for training admissions, dojo
              timings, or championship enquiries.
            </p>
          </div>
          <Link
            to="/contact-us"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          >
            <span>Contact Us</span>
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </section>

        <form
          id="ask-question-form"
          noValidate
          onSubmit={handleSubmit}
          aria-labelledby="ask-heading"
          className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 md:p-8 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
              ASK A QUESTION
            </span>
            <h2 id="ask-heading" className="font-title text-headline-sm">
              Ask a Question
            </h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Can&apos;t find your answer above? Send us your question and the association will
              respond.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-label-md">Full Name</span>
              <input
                type="text"
                name="name"
                value={values.name}
                onChange={update('name')}
                placeholder="Enter your full name"
                maxLength={100}
                aria-invalid={Boolean(errors.name)}
                className={INPUT_CLASS}
              />
              {fieldError('name')}
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-label-md">Email Address</span>
              <input
                type="email"
                name="email"
                value={values.email}
                onChange={update('email')}
                placeholder="you@example.com"
                maxLength={254}
                aria-invalid={Boolean(errors.email)}
                className={INPUT_CLASS}
              />
              {fieldError('email')}
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="text-label-md">Topic</span>
            <select
              name="topic"
              value={values.topic}
              onChange={update('topic')}
              aria-label="Question topic"
              className={INPUT_CLASS}
            >
              {enquiryTopics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-label-md">Your Question</span>
            <textarea
              rows="4"
              name="question"
              value={values.question}
              onChange={update('question')}
              placeholder="Write your question here..."
              maxLength={2000}
              aria-invalid={Boolean(errors.question)}
              className={INPUT_CLASS}
            />
            {fieldError('question')}
          </label>

          <button
            type="submit"
            disabled={isSending}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
          >
            {isSending ? 'Sending…' : 'Submit Question'}
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              send
            </span>
          </button>

          {showPreview && (
            <p
              role="status"
              className="text-body-sm text-light-crimson-text dark:text-dark-crimson-text"
            >
              Preview only: this form doesn't send messages yet. Please contact the association
              directly.
            </p>
          )}
          {submitError && (
            <p role="alert" className="text-body-sm text-error">
              {submitError}
            </p>
          )}
          {submitted && (
            <p
              role="status"
              className="text-body-sm text-light-crimson-text dark:text-dark-crimson-text"
            >
              Thank you! Your question has been recorded.
            </p>
          )}
        </form>
      </main>
    </PageShell>
  );
}
