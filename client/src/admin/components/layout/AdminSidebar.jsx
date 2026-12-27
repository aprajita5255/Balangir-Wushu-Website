const ADMIN_NAV_ITEMS = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: 'dashboard',
    path: '/admin/dashboard',
    permission: { page: 'account', action: 'view' },
  },
  {
    key: 'users',
    label: 'Users',
    icon: 'people',
    path: '/admin/users',
    permission: { page: 'users', action: 'view' },
  },
  {
    key: 'roles',
    label: 'Roles & Permissions',
    icon: 'policy',
    path: '/admin/roles',
    permission: { page: 'roles', action: 'view' },
  },
  {
    key: 'home',
    label: 'Home Content',
    icon: 'home',
    path: '/admin/home/hero',
    permission: { page: 'hero', action: 'view' },
  },
  {
    key: 'about',
    label: 'About Us',
    icon: 'info',
    path: '/admin/about',
    permission: { page: 'about', action: 'view' },
  },
  {
    key: 'members',
    label: 'Association Members',
    icon: 'group',
    path: '/admin/members',
    permission: { page: 'members', action: 'view' },
  },
  {
    key: 'dojos',
    label: 'Dojos / Training Centres',
    icon: 'location_on',
    path: '/admin/dojos',
    permission: { page: 'dojos', action: 'view' },
  },
  {
    key: 'achievements',
    label: 'Achievements',
    icon: 'emoji_events',
    path: '/admin/achievements',
    permission: { page: 'achievements', action: 'view' },
  },
  {
    key: 'recognitions',
    label: 'Recognitions',
    icon: 'verified',
    path: '/admin/recognitions',
    permission: { page: 'recognitions', action: 'view' },
  },
  {
    key: 'news',
    label: 'News & Notices',
    icon: 'article',
    path: '/admin/news',
    permission: { page: 'news', action: 'view' },
  },
  {
    key: 'events',
    label: 'Events',
    icon: 'event',
    path: '/admin/events',
    permission: { page: 'events', action: 'view' },
  },
  {
    key: 'gallery',
    label: 'Gallery',
    icon: 'photo',
    path: '/admin/gallery',
    permission: { page: 'albums', action: 'view' },
  },
  {
    key: 'testimonials',
    label: 'Testimonials',
    icon: 'comment',
    path: '/admin/testimonials',
    permission: { page: 'testimonials', action: 'view' },
  },
  {
    key: 'partners',
    label: 'Partners & Sponsors',
    icon: 'handshake',
    path: '/admin/partners',
    permission: { page: 'partners', action: 'view' },
  },
  {
    key: 'contact',
    label: 'Contact Information',
    icon: 'contact_support',
    path: '/admin/contact',
    permission: { page: 'contactdetails', action: 'view' },
  },
  {
    key: 'enquiries',
    label: 'Visitor Enquiries',
    icon: 'mail',
    path: '/admin/enquiries',
    permission: { page: 'enquiries', action: 'view' },
  },
  {
    key: 'faqs',
    label: 'FAQs',
    icon: 'question_answer',
    path: '/admin/faqs',
    permission: { page: 'faqs', action: 'view' },
  },
  {
    key: 'questions',
    label: 'Visitor Questions',
    icon: 'outline',
    path: '/admin/questions',
    permission: { page: 'questions', action: 'view' },
  },
  {
    key: 'navbar',
    label: 'Navbar & Footer',
    icon: 'menu',
    path: '/admin/navbar',
    permission: { page: 'navbar', action: 'view' },
  },
  {
    key: 'settings',
    label: 'Settings',
    icon: 'settings',
    path: '/admin/settings',
    permission: { page: 'contactdetails', action: 'view' },
  },
  {
    key: 'platform',
    label: 'Platform Settings',
    icon: 'admin_panel_settings',
    path: '/admin/platform',
    permission: { page: 'look', action: 'view' },
    platformOnly: true,
  },
];

function hasPermission(user, page, action) {
  if (!user) return false;
  if (user.isPlatformAdmin) return true;
  if (!user.role) return false;
  const rolePermissions = user.role.permissions || [];
  const perm = rolePermissions.find((p) => p.page === page);
  if (!perm) return false;
  return perm.actions.includes(action);
}

export default function AdminSidebar({
  activePath,
  isOpen = false,
  onClose,
  onItemClick,
  onLogout,
  user,
}) {
  const isPlatformAdmin = user?.isPlatformAdmin === true;

  const visibleItems = ADMIN_NAV_ITEMS.filter((item) => {
    if (item.platformOnly && !isPlatformAdmin) return false;
    if (item.permission) {
      return hasPermission(user, item.permission.page, item.permission.action);
    }
    return true;
  });

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 bg-dark-surface border-r border-dark-outline-variant flex flex-col transition-transform duration-state-change ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
        aria-label="Admin navigation"
      >
        <div className="p-5 border-b border-dark-outline-variant">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary text-on-primary flex items-center justify-center text-label-sm font-medium">
              BD
            </div>
            <span className="text-headline-sm font-heading font-medium text-dark-on-surface tracking-tight">
              BDWA Admin
            </span>
          </div>
        </div>
        <nav className="p-4 space-y-1 flex-1 overflow-y-auto" aria-label="Main navigation">
          {visibleItems.map((item) => {
            const active = activePath === item.path || activePath.startsWith(item.path);
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onItemClick(item.path)}
                className={`flex items-center gap-3 px-4 py-3 text-label-md rounded-md transition-colors duration-state-change ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'text-dark-on-surface-variant hover:bg-dark-surface-container-high hover:text-dark-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
        <div className="p-4 border-t border-dark-outline-variant bg-dark-surface">
          <button
            type="button"
            className="w-full flex items-center gap-3 px-4 py-3 text-label-md text-dark-on-surface-variant hover:text-dark-crimson-text hover:bg-dark-surface-container-high rounded-md transition-colors duration-state-change"
            onClick={() => {
              if (typeof onLogout === 'function') {
                onLogout();
              } else if (typeof onItemClick === 'function') {
                onItemClick('/admin/login');
              }
            }}
          >
            <span className="material-symbols-outlined text-lg" aria-hidden="true">
              logout
            </span>
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
