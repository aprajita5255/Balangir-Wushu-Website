export default function AdminHeader({ user, onThemeToggle, onSidebarToggle, onLogout }) {
  return (
    <header className="sticky top-0 z-20 w-full bg-dark-surface border-b border-dark-outline-variant md:pl-64">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onSidebarToggle}
            className="md:hidden w-10 h-10 rounded-sm border border-dark-outline bg-dark-surface-container flex items-center justify-center text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high"
            aria-label="Toggle sidebar"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              menu
            </span>
          </button>
          <span className="text-headline-sm font-heading font-medium text-dark-on-surface hidden sm:block">
            BDWA Admin Panel
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onThemeToggle}
            className="w-10 h-10 rounded-sm border border-dark-outline bg-dark-surface-container flex items-center justify-center text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high"
            aria-label="Toggle theme"
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              dark_mode
            </span>
          </button>
          <div className="flex items-center gap-3 pl-4 border-l border-dark-outline-variant">
            <div className="text-right hidden sm:block">
              <p className="text-label-sm text-dark-on-surface font-medium">{user?.name}</p>
              <p className="text-label-xs text-dark-on-surface-variant">
                {user?.isPlatformAdmin ? 'Platform Admin' : 'Association Admin'}
              </p>
            </div>
            <button
              type="button"
              onClick={onLogout}
              className="w-10 h-10 rounded-sm border border-dark-outline bg-dark-surface-container flex items-center justify-center text-dark-on-surface-variant hover:text-dark-crimson-text hover:bg-dark-surface-container-high"
              aria-label="Logout"
            >
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                logout
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
