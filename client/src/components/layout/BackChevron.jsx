import { useNavigate } from 'react-router-dom';

export default function BackChevron({ fallbackTo = '/', className = '-mb-4' }) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate(fallbackTo);
    }
  };

  return (
    <div className={`flex items-center ${className}`}>
      <button
        type="button"
        id="global-prev-page-btn"
        onClick={handleBack}
        aria-label="Go back"
        className="inline-flex items-center justify-center w-11 h-11 -ml-3 bg-transparent border-0 text-light-on-surface dark:text-dark-on-surface cursor-pointer hover:opacity-70 transition-opacity duration-state-change focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
      >
        <svg
          className="w-7 h-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
    </div>
  );
}
