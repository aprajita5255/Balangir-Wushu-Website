import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../data/siteData';
import { getSocialLinks, getValidSocialUrl } from '../../services/site';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const socialLinks = getSocialLinks();
  const validSocialLinks = Object.entries(socialLinks)
    .map(([platform, url]) => ({ platform, url: getValidSocialUrl(url) }))
    .filter((item) => item.url);

  const handleShare = async () => {
    const shareData = {
      title: 'Balangir District Wushu Association',
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }
    try {
      if (navigator.clipboard && window.location.href) {
        await navigator.clipboard.writeText(window.location.href);
      }
    } catch {
      // Ignore clipboard errors
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="relative z-10 border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <img
              src={SITE_CONFIG.logo}
              alt="BDWA Logo"
              loading="lazy"
              className="w-10 h-10 rounded-full object-cover border border-light-outline dark:border-dark-outline"
            />
            <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
              {SITE_CONFIG.associationName}
            </span>
          </div>
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {SITE_CONFIG.footerDescription}
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <span className="text-label-md uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface mb-1">
            Quick Links
          </span>
          <Link
            to="/"
            className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-crimson-text dark:hover:text-dark-crimson-text"
          >
            Home
          </Link>
          <Link
            to="/about-us"
            className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-crimson-text dark:hover:text-dark-crimson-text"
          >
            About Us
          </Link>
          <Link
            to="/news"
            className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-crimson-text dark:hover:text-dark-crimson-text"
          >
            News
          </Link>
          <Link
            to="/events"
            className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-crimson-text dark:hover:text-dark-crimson-text"
          >
            Events
          </Link>
          <Link
            to="/gallery"
            className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-crimson-text dark:hover:text-dark-crimson-text"
          >
            Gallery
          </Link>
        </div>

        <div className="flex flex-col gap-2.5">
          <span className="text-label-md uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface mb-1">
            Association
          </span>
          <Link
            to="/dojos"
            className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-crimson-text dark:hover:text-dark-crimson-text"
          >
            Dojos
          </Link>
          <Link
            to="/achievements"
            className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-crimson-text dark:hover:text-dark-crimson-text"
          >
            Achievements
          </Link>
          <Link
            to="/about-us/members"
            className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-crimson-text dark:hover:text-dark-crimson-text"
          >
            Association Members
          </Link>
          <Link
            to="/about-us/recognitions"
            className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-crimson-text dark:hover:text-dark-crimson-text"
          >
            Recognitions
          </Link>
          <Link
            to="/faqs"
            className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-crimson-text dark:hover:text-dark-crimson-text"
          >
            FAQs
          </Link>
          <Link
            to="/contact-us"
            className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-crimson-text dark:hover:text-dark-crimson-text"
          >
            Contact Us
          </Link>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-label-md uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface">
            Connect &amp; Share
          </span>
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {SITE_CONFIG.address}
          </p>
          <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {SITE_CONFIG.phone}
          </p>
          <button
            type="button"
            id="share-website-btn"
            onClick={handleShare}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-crimson-outline bg-gradient-to-b from-primary/20 via-primary/5 to-transparent text-label-md text-light-on-surface dark:text-dark-on-surface hover:bg-primary/15 transition-colors duration-state-change w-fit focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              share
            </span>
            <span id="share-btn-text">{copied ? 'Link Copied!' : 'Share Website'}</span>
          </button>

          {validSocialLinks.length > 0 && (
            <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant">
              <span className="text-label-md uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface">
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

      <div className="border-t border-light-outline-variant dark:border-dark-outline-variant py-5 px-6 text-center">
        <p className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {SITE_CONFIG.copyrightText}
        </p>
      </div>
    </footer>
  );
}
