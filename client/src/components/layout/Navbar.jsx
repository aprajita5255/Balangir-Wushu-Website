import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import { usePublicAuth } from '../../context/AuthContext.jsx';
import { siteConfig } from '../../services/site';

const PRIMARY_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about-us', label: 'About Us' },
  { to: '/news', label: 'News' },
  { to: '/events', label: 'Events' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/dojos', label: 'Dojos' },
];

const MORE_LINKS = [
  { to: '/achievements', label: 'Achievements' },
  { to: '/faqs', label: 'FAQs' },
  { to: '/contact-us', label: 'Contact Us' },
];

export default function Navbar({ isHome = false }) {
  const { theme, toggleTheme } = useTheme();
  const { isAuthenticated } = usePublicAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [openMenuState, setOpenMenuState] = useState({ path: '', more: false, mobile: false });

  const moreOpen = openMenuState.path === location.pathname && openMenuState.more;
  const mobileOpen = openMenuState.path === location.pathname && openMenuState.mobile;

  const setMoreOpen = (next) => {
    setOpenMenuState((prev) => {
      const current = prev.path === location.pathname ? prev.more : false;
      const resolved = typeof next === 'function' ? next(current) : next;
      return { path: location.pathname, more: resolved, mobile: false };
    });
  };

  const setMobileOpen = (next) => {
    setOpenMenuState((prev) => {
      const current = prev.path === location.pathname ? prev.mobile : false;
      const resolved = typeof next === 'function' ? next(current) : next;
      return { path: location.pathname, more: false, mobile: resolved };
    });
  };
  const moreRef = useRef(null);

  const isMoreActive = MORE_LINKS.some((item) => location.pathname.startsWith(item.to));

  const isActive = (to) => {
    if (to === '/') return location.pathname === '/';
    return location.pathname.startsWith(to);
  };

  useEffect(() => {
    function handleOutsideClick(e) {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setOpenMenuState((prev) => (prev.more ? { ...prev, more: false } : prev));
      }
    }
    function handleEsc(e) {
      if (e.key === 'Escape') {
        setOpenMenuState((prev) =>
          prev.more || prev.mobile ? { ...prev, more: false, mobile: false } : prev
        );
      }
    }
    document.addEventListener('click', handleOutsideClick);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('click', handleOutsideClick);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const headerClass = isHome
    ? 'sticky top-0 z-40 w-full bg-light-surface/95 dark:bg-black/95 border-b border-light-outline-variant dark:border-white/15 shadow-[0_4px_20px_rgba(0,0,0,0.65)]'
    : 'sticky top-0 z-40 w-full bg-light-surface/95 dark:bg-dark-surface/95 border-b border-light-outline-variant dark:border-dark-outline-variant backdrop-blur-sm';

  const containerClass = isHome
    ? 'w-full px-6 lg:px-12 h-24 flex items-center justify-between gap-6'
    : 'max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-4';

  const navLinkClass = (active) => {
    if (isHome) {
      return active
        ? 'text-[20px] font-normal text-light-on-surface dark:text-white border-b-2 border-light-on-surface dark:border-white pb-1'
        : 'text-[20px] font-normal text-light-on-surface-variant dark:text-white/85 hover:text-light-on-surface dark:hover:text-white transition-colors duration-state-change';
    }
    return active
      ? 'text-label-lg text-light-on-surface dark:text-dark-on-surface border-b-2 border-light-on-surface dark:border-dark-on-surface pb-1'
      : 'text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change';
  };

  return (
    <header className={headerClass}>
      <div className={containerClass}>
        <Link
          to="/"
          className="flex items-center gap-3 shrink-0"
          aria-label="Balangir District Wushu Association Home"
        >
          <img
            src={siteConfig.logo}
            alt="BDWA Logo"
            className={
              isHome
                ? 'w-14 h-14 rounded-full object-cover border border-light-outline dark:border-dark-outline'
                : 'w-11 h-11 rounded-full object-cover border border-light-outline dark:border-dark-outline'
            }
          />
        </Link>

        <nav
          className={
            isHome ? 'hidden lg:flex items-center gap-9' : 'hidden lg:flex items-center gap-7'
          }
          aria-label="Primary Navigation"
        >
          {PRIMARY_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className={navLinkClass(isActive(link.to))}>
              {link.label}
            </Link>
          ))}

          <div
            ref={moreRef}
            className="relative"
            onMouseEnter={() => setMoreOpen(true)}
            onMouseLeave={() => setMoreOpen(false)}
          >
            <button
              type="button"
              id="more-menu-btn"
              aria-expanded={moreOpen}
              aria-haspopup="true"
              onClick={(e) => {
                e.stopPropagation();
                setMoreOpen((prev) => !prev);
              }}
              className={`inline-flex items-center gap-1 ${navLinkClass(isMoreActive)}`}
            >
              <span>More</span>
              <span
                className={`material-symbols-outlined ${isHome ? 'text-lg' : 'text-base'}`}
                aria-hidden="true"
              >
                expand_more
              </span>
            </button>

            {moreOpen && (
              <div
                id="more-menu-dropdown"
                className={
                  isHome
                    ? 'absolute left-0 mt-3 w-48 rounded-DEFAULT border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-black py-1 z-50 shadow-lg'
                    : 'absolute left-0 mt-3 w-44 rounded-DEFAULT border border-light-outline dark:border-dark-outline bg-light-surface dark:bg-dark-surface-container py-1 z-50 shadow-lg'
                }
              >
                {MORE_LINKS.map((item, idx) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`block ${
                      isHome ? 'px-5 py-3 text-[18px]' : 'px-4 py-2.5 text-body-md'
                    } text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high ${
                      idx < MORE_LINKS.length - 1
                        ? 'border-b border-light-outline-variant dark:border-dark-outline-variant'
                        : ''
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className={isHome ? 'flex items-center gap-5' : 'flex items-center gap-3'}>
          <button
            type="button"
            id="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            className={
              isHome
                ? 'inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline dark:border-white/60 bg-transparent text-light-on-surface dark:text-white hover:border-primary transition-colors duration-state-change'
                : 'inline-flex items-center justify-center w-9 h-9 rounded-full border border-light-outline dark:border-dark-outline bg-transparent text-light-on-surface dark:text-dark-on-surface hover:border-primary transition-colors duration-state-change'
            }
          >
            <span
              className={
                isHome ? 'material-symbols-outlined text-xl' : 'material-symbols-outlined text-lg'
              }
              aria-hidden="true"
            >
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (isAuthenticated) {
                navigate('/admin/dashboard');
              } else {
                navigate('/admin/login');
              }
            }}
            aria-label={isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}
            className={
              isHome
                ? 'hidden sm:inline-flex items-center justify-center px-7 py-3 rounded-none bg-primary text-on-primary text-[20px] font-normal hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'
                : 'hidden sm:inline-flex items-center justify-center px-5 py-2 rounded-sm bg-primary text-on-primary text-label-lg hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary'
            }
          >
            {isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}
          </button>

          <button
            type="button"
            id="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className={
              isHome
                ? 'lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface'
                : 'lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm border border-light-outline dark:border-dark-outline text-light-on-surface dark:text-dark-on-surface'
            }
          >
            <span className="material-symbols-outlined text-xl" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface px-6 py-4"
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {[...PRIMARY_LINKS, ...MORE_LINKS].map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`py-1.5 text-body-md ${
                    active
                      ? 'font-semibold text-light-crimson-text dark:text-dark-crimson-text'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={() => {
                if (isAuthenticated) {
                  navigate('/admin/dashboard');
                } else {
                  navigate('/admin/login');
                }
                setMobileOpen(false);
              }}
              aria-label={isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}
              className="mt-2 inline-flex items-center justify-center px-5 py-2.5 rounded-sm bg-primary text-on-primary text-label-lg w-full hover:opacity-90 transition-colors duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              {isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
