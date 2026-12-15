import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getEnquiryTopics } from '../services/community';
import { getSiteConfig, submitEnquiry, getSocialLinks, getValidSocialUrl } from '../services/site';
import { TextField } from '../components/common/TextField';
import { ContactLocationCard } from '../components/contact/ContactLocationCard';
import { isPublicApiEnabled } from '../config/publicApiFlag';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s-]{10,15}$/;
function validate(values) {
  const errors = {};
  if (values.fullName.trim().length < 3) errors.fullName = 'Please enter your full name.';
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.phone.trim() && !PHONE_RE.test(values.phone.trim()))
    errors.phone = 'Please enter a valid phone number.';
  if (values.subject.trim().length < 3) errors.subject = 'Please enter a subject.';
  if (values.message.trim().length < 10)
    errors.message = 'Please write a message of at least 10 characters.';
  return errors;
}
export default function ContactPage() {
  useDocumentTitle('Contact Us');
  const [searchParams] = useSearchParams();
  const siteConfig = getSiteConfig();
  const socialLinks = getSocialLinks();
  const validSocialLinks = Object.entries(socialLinks)
    .map(([platform, url]) => ({ platform, url: getValidSocialUrl(url) }))
    .filter((item) => item.url);
  const enquiryTopics = getEnquiryTopics();
  const topicParam = searchParams.get('topic') || '';
  const initialTopic = enquiryTopics.includes(topicParam) ? topicParam : 'General';

  const [values, setValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    topic: initialTopic,
    subject: topicParam && initialTopic !== 'General' ? '' : '',
    message: '',
  });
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
      await submitEnquiry({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        topic: values.topic,
        subject: values.subject.trim(),
        message: values.message.trim(),
      });
      setSubmitted(true);
      setValues({
        fullName: '',
        email: '',
        phone: '',
        topic: initialTopic,
        subject: '',
        message: '',
      });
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
  return (
    <PageShell>
      <main className="relative z-10 flex-1 max-w-7xl w-full mx-auto px-6 pt-6 pb-12 flex flex-col gap-10">
        <BackChevron fallbackTo="/" className="-mb-6" />

        <section className="flex flex-col gap-3 max-w-2xl">
          <span className="text-label-md uppercase tracking-widest text-light-crimson-text dark:text-dark-crimson-text">
            GET IN TOUCH
          </span>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg tracking-wide">
            CONTACT US
          </h1>
          <p className="text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Reach out to Balangir District Wushu Association for training enquiries, event
            participation, or general information.
          </p>
        </section>
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 flex flex-col gap-8">
            <div className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-4">
              <h2 className="font-title text-headline-sm">Association Details</h2>
              <div className="flex flex-col gap-3 text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-lg text-light-crimson-text dark:text-dark-crimson-text"
                    aria-hidden="true"
                  >
                    location_on
                  </span>
                  <span>
                    {siteConfig.associationName}
                    <br />
                    {siteConfig.address}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-lg text-light-crimson-text dark:text-dark-crimson-text"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <span>{siteConfig.phone}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-lg text-light-crimson-text dark:text-dark-crimson-text"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <span>{siteConfig.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="material-symbols-outlined text-lg text-light-crimson-text dark:text-dark-crimson-text"
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <span>{siteConfig.officeHours}</span>
                </div>
                {validSocialLinks.length > 0 && (
                  <div className="flex flex-col gap-2">
                    <span className="text-label-md uppercase tracking-wider text-light-crimson-text dark:text-dark-crimson-text">
                      Follow Us
                    </span>
                    <div className="flex gap-3 flex-wrap">
                      {validSocialLinks.map(({ platform, url }) => (
                        <a
                          key={platform}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-primary/15 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          {platform.charAt(0).toUpperCase() + platform.slice(1)}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <form
              id="contact-form"
              noValidate
              onSubmit={handleSubmit}
              className="rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-4"
            >
              <h2 className="font-title text-headline-sm">Send an Enquiry</h2>
              <label className="flex flex-col gap-1.5">
                <span className="text-label-md">Full Name</span>
                <TextField
                  id="fullName"
                  name="fullName"
                  value={values.fullName}
                  onChange={update('fullName')}
                  placeholder="Enter your full name"
                  maxLength={100}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                />
                <span id="err-fullName">{fieldError('fullName')}</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md">Email Address</span>
                  <TextField
                    id="email"
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={update('email')}
                    placeholder="you@example.com"
                    maxLength={254}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {fieldError('email')}
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md">Phone Number</span>
                  <TextField
                    id="phone"
                    type="tel"
                    name="phone"
                    value={values.phone}
                    onChange={update('phone')}
                    placeholder="+91 98XXX XXXXX"
                    maxLength={20}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {fieldError('phone')}
                </label>
              </div>
              <label className="flex flex-col gap-1.5">
                <span className="text-label-md">Topic</span>
                <select
                  name="topic"
                  value={values.topic}
                  onChange={update('topic')}
                  aria-label="Enquiry topic"
                  className="w-full px-4 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                >
                  {enquiryTopics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-md">Subject</span>
                <TextField
                  id="subject"
                  name="subject"
                  value={values.subject}
                  onChange={update('subject')}
                  placeholder="Training enquiry, event details, etc."
                  maxLength={150}
                  aria-invalid={Boolean(errors.subject)}
                />
                {fieldError('subject')}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-md">Message</span>
                <TextField
                  id="message"
                  name="message"
                  value={values.message}
                  onChange={update('message')}
                  placeholder="Write your message here..."
                  maxLength={2000}
                  aria-invalid={Boolean(errors.message)}
                  className="min-h-[100px]"
                />
                {fieldError('message')}
              </label>

              <button
                type="submit"
                id="submit-btn"
                disabled={isSending}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
              >
                {isSending ? 'Sending…' : 'Submit'}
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
                  Thank you! Your enquiry has been recorded.
                </p>
              )}
            </form>
          </div>

          <ContactLocationCard siteConfig={siteConfig} />
        </section>
      </main>
    </PageShell>
  );
}
