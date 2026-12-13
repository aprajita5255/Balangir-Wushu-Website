import Navbar from './Navbar';
import Footer from './Footer';

export default function PageShell({
  children,
  showFooter = true,
  isHome = false,
  glowStyle = 'radial-gradient(circle at 88% 28%, rgba(110, 0, 0, 0.42) 0%, rgba(110, 0, 0, 0.12) 34%, rgba(0, 0, 0, 0) 65%)',
}) {
  return (
    <div
      className={`min-h-screen flex flex-col relative overflow-x-hidden ${
        isHome ? 'bg-light-background dark:bg-black' : 'bg-light-background dark:bg-dark-background'
      }`}
    >
      <div
        className="hidden dark:block pointer-events-none fixed inset-0 z-0"
        style={{ background: glowStyle }}
        aria-hidden="true"
      />
      <Navbar isHome={isHome} />
      {children}
      {showFooter && <Footer />}
    </div>
  );
}
