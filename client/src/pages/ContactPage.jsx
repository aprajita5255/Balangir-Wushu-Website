import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import PageShell from '../components/layout/PageShell';
import BackChevron from '../components/layout/BackChevron';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { getEnquiryTopics } from '../services/community';
import { getSiteConfig } from '../services/site';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s-]{10,15}$/;
const INPUT_CLASS =
  'w-full px-4 py-2.5 rounded-sm border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none';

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
  const [mapStatus, setMapStatus] = useState('loading');
  const mapRef = useRef(null);

  useEffect(() => {
    const { lat, lng } = siteConfig.coordinates;
    let map;
    let tileErrors = 0;
    let usingFallback = false;
    try {
      map = L.map('bdwa-map', { center: [lat, lng], zoom: 16, scrollWheelZoom: false });
      mapRef.current = map;
      const primaryTiles = L.tileLayer(
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
        { maxZoom: 19, attribution: 'Tiles © Esri — OpenStreetMap contributors' }
      );
      const fallbackTiles = L.tileLayer('https://tile.openstreetmap.de/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors',
      });
      const hideStatus = () => setMapStatus('ready');
      primaryTiles.on('tileload', hideStatus);
      primaryTiles.on('load', hideStatus);
      primaryTiles.on('tileerror', () => {
        tileErrors += 1;
        if (tileErrors >= 3 && !usingFallback) {
          usingFallback = true;
          map.removeLayer(primaryTiles);
          fallbackTiles.on('tileload', hideStatus);
          fallbackTiles.on('load', hideStatus);
          fallbackTiles.addTo(map);
        }
      });
      primaryTiles.addTo(map);

      const pinIcon = L.divIcon({
        className: '',
        html: '<div class="bdwa-map-pin"><span class="material-symbols-outlined text-lg" aria-hidden="true">location_on</span></div>',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -30],
      });
      L.marker([lat, lng], { icon: pinIcon })
        .addTo(map)
        .bindPopup(
          `<div style="min-width:190px;line-height:1.45;"><strong style="display:block;font-size:14px;margin-bottom:4px;">${siteConfig.associationName}</strong><span style="font-size:12px;opacity:0.85;">${siteConfig.address}</span></div>`
        );
      const timer = setTimeout(() => map.invalidateSize(), 200);
      return () => {
        clearTimeout(timer);
        map.remove();
      };
    } catch {
      queueMicrotask(() => setMapStatus('error'));
      return undefined;
    }
  }, [siteConfig]);

  const update = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    setSubmitted(false);
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
    setValues({ fullName: '', email: '', phone: '', topic: 'General', subject: '', message: '' });
  };

  const fieldError = (name) =>
    errors[name] ? (
      <span role="alert" className="text-body-sm text-error">
        {errors[name]}
      </span>
    ) : null;

  const { lat, lng } = siteConfig.coordinates;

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
                <input
                  type="text"
                  name="fullName"
                  value={values.fullName}
                  onChange={update('fullName')}
                  placeholder="Enter your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'err-fullName' : undefined}
                  className={INPUT_CLASS}
                />
                <span id="err-fullName">{fieldError('fullName')}</span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md">Email Address</span>
                  <input
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={update('email')}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={INPUT_CLASS}
                  />
                  {fieldError('email')}
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="text-label-md">Phone Number</span>
                  <input
                    type="tel"
                    name="phone"
                    value={values.phone}
                    onChange={update('phone')}
                    placeholder="+91 98XXX XXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    className={INPUT_CLASS}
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
                <span className="text-label-md">Subject</span>
                <input
                  type="text"
                  name="subject"
                  value={values.subject}
                  onChange={update('subject')}
                  placeholder="Training enquiry, event details, etc."
                  aria-invalid={Boolean(errors.subject)}
                  className={INPUT_CLASS}
                />
                {fieldError('subject')}
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-md">Message</span>
                <textarea
                  rows="4"
                  name="message"
                  value={values.message}
                  onChange={update('message')}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className={INPUT_CLASS}
                />
                {fieldError('message')}
              </label>

              <button
                type="submit"
                id="submit-btn"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
              >
                Submit
              </button>
              {submitted && (
                <p
                  id="form-feedback"
                  role="status"
                  className="text-body-sm text-light-crimson-text dark:text-dark-crimson-text"
                >
                  Thank you! Your enquiry has been recorded.
                </p>
              )}
            </form>
          </div>

          <div className="lg:col-span-6 rounded-md border border-light-outline-variant dark:border-dark-outline bg-light-surface-container dark:bg-dark-surface-container p-6 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-sm uppercase">
                LOCATION
              </span>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Plus Code: {siteConfig.plusCode}
              </span>
            </div>
            <h2 className="font-title text-headline-sm">{siteConfig.associationName}</h2>
            <p className="text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {siteConfig.address}
            </p>

            <div className="relative w-full h-80 rounded-DEFAULT overflow-hidden border border-light-outline-variant dark:border-dark-outline bg-light-surface dark:bg-dark-surface">
              <div
                id="bdwa-map"
                className="w-full h-full z-0"
                role="region"
                aria-label="Interactive map showing Balangir District Wushu Association at PF38+9GP, Saraswati Nagar, Balangir"
                data-testid="bdwa-map"
              />
              {mapStatus !== 'ready' && (
                <div
                  id="bdwa-map-status"
                  className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-light-surface/90 dark:bg-dark-surface/90 text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant"
                >
                  <span>
                    {mapStatus === 'error'
                      ? `Interactive map unavailable. Open in Google Maps (${lat}, ${lng}).`
                      : 'Loading interactive map…'}
                  </span>
                </div>
              )}
            </div>

            <a
              href={siteConfig.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-primary text-on-primary font-body text-label-lg font-medium hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary w-fit"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                directions
              </span>
              <span>Get Directions</span>
            </a>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
