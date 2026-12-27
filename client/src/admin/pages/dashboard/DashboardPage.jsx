import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth.js';
import { adminApi } from '../../services/adminApi.js';
import { SectionHeading } from '../../components/common/SectionHeading.jsx';

const STATS = [
  {
    key: 'news',
    label: 'News Articles',
    api: () => adminApi.news.list({ limit: 1 }),
    icon: 'article',
  },
  { key: 'events', label: 'Events', api: () => adminApi.events.list({ limit: 1 }), icon: 'event' },
  {
    key: 'achievements',
    label: 'Achievements',
    api: () => adminApi.achievements.list({ limit: 1 }),
    icon: 'emoji_events',
  },
  {
    key: 'dojos',
    label: 'Dojos',
    api: () => adminApi.dojos.list({ limit: 1 }),
    icon: 'location_on',
  },
  {
    key: 'albums',
    label: 'Gallery Albums',
    api: () => adminApi.gallery.list({ limit: 1 }),
    icon: 'photo',
  },
  {
    key: 'testimonials',
    label: 'Testimonials',
    api: () => adminApi.testimonials.list({ limit: 1 }),
    icon: 'comment',
  },
  {
    key: 'enquiries',
    label: 'Visitor Enquiries',
    api: () => adminApi.submissions.enquiries.list(),
    icon: 'mail',
  },
  {
    key: 'questions',
    label: 'Visitor Questions',
    api: () => adminApi.submissions.questions.list(),
    icon: 'outline',
  },
  { key: 'users', label: 'Users', api: () => adminApi.users.list({ limit: 1 }), icon: 'people' },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      const results = {};
      try {
        await Promise.all(
          STATS.map(async (s) => {
            try {
              const res = await s.api();
              results[s.key] = res.total !== undefined ? res.total : res.results || 0;
            } catch {
              results[s.key] = 0;
            }
          })
        );
      } catch {
        // Ignore
      }
      setStats(results);
      setLoading(false);
    };
    loadStats();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <span className="material-symbols-outlined text-crimson-text text-3xl animate-pulse">
          loading
        </span>
      </div>
    );
  }

  return (
    <div>
      <SectionHeading title="Dashboard" subtitle="Overview of BDWA website activity" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-6">
        {STATS.map((s) => (
          <div
            key={s.key}
            className="bg-dark-surface-container border border-dark-outline rounded-md p-6"
          >
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-label-sm text-dark-on-surface-variant uppercase tracking-wider">
                  {s.label}
                </p>
                <p className="text-display-md font-heading font-medium text-dark-on-surface">
                  {stats[s.key] ?? 0}
                </p>
              </div>
              <span className="material-symbols-outlined text-lg text-dark-on-surface-variant/50">
                {s.icon}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 bg-dark-surface-container border border-dark-outline rounded-md p-6">
        <p className="text-body-sm text-dark-on-surface-variant">
          Welcome back, {user?.name}. Manage BDWA website content using the sidebar navigation.
        </p>
      </div>
    </div>
  );
}
