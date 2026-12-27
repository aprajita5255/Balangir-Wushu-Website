import { useState, useEffect } from 'react';
import { adminApi } from '../../services/adminApi.js';
import { PrimaryButton } from '../../../components/common/PrimaryButton.jsx';

export default function NavbarFooterPage() {
  const [navbar, setNavbar] = useState({ moreButtonLabel: '', ctaLabel: '' });
  const [footer, setFooter] = useState({ copyrightText: '', tagline: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    let mounted = true;
    Promise.all([adminApi.settings.navbar.get(), adminApi.settings.footer.get()])
      .then(([navRes, footRes]) => {
        if (!mounted) return;
        if (navRes?.data) setNavbar((prev) => ({ ...prev, ...navRes.data }));
        if (footRes?.data) setFooter((prev) => ({ ...prev, ...footRes.data }));
      })
      .catch((err) => {
        if (mounted) setError(err.message || 'Failed to load navbar and footer settings');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      await Promise.all([
        adminApi.settings.navbar.update(navbar),
        adminApi.settings.footer.update(footer),
      ]);
      setSuccess('Navbar and footer settings saved.');
    } catch (err) {
      setError(err.message || 'Failed to save changes');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-body-sm text-dark-on-surface-variant">Loading configuration...</p>;
  }

  return (
    <form onSubmit={handleSave} className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-display-lg font-heading font-medium text-dark-on-surface">
          Navbar & Footer
        </h2>
        <p className="text-body-sm text-dark-on-surface-variant">
          Edit existing navbar and footer labels
        </p>
      </div>

      {error && (
        <div className="rounded-sm border border-error/50 bg-error/10 p-4 text-body-sm text-error">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-sm border border-dark-outline bg-dark-surface-container p-4 text-body-sm text-dark-on-surface">
          {success}
        </div>
      )}

      <div className="rounded-sm border border-dark-outline-variant bg-dark-surface p-6 space-y-4">
        <h3 className="text-title-md font-heading text-dark-on-surface">Navbar</h3>
        <div>
          <label className="block text-label-sm text-dark-on-surface-variant mb-1">
            More Dropdown Label
          </label>
          <input
            type="text"
            value={navbar.moreButtonLabel || ''}
            onChange={(e) => setNavbar((prev) => ({ ...prev, moreButtonLabel: e.target.value }))}
            className="w-full px-3 py-2 rounded-sm border border-dark-outline bg-dark-surface-container text-dark-on-surface text-body-sm"
          />
        </div>
        <div>
          <label className="block text-label-sm text-dark-on-surface-variant mb-1">
            CTA Button Label
          </label>
          <input
            type="text"
            value={navbar.ctaLabel || ''}
            onChange={(e) => setNavbar((prev) => ({ ...prev, ctaLabel: e.target.value }))}
            className="w-full px-3 py-2 rounded-sm border border-dark-outline bg-dark-surface-container text-dark-on-surface text-body-sm"
          />
        </div>
      </div>

      <div className="rounded-sm border border-dark-outline-variant bg-dark-surface p-6 space-y-4">
        <h3 className="text-title-md font-heading text-dark-on-surface">Footer</h3>
        <div>
          <label className="block text-label-sm text-dark-on-surface-variant mb-1">Tagline</label>
          <input
            type="text"
            value={footer.tagline || ''}
            onChange={(e) => setFooter((prev) => ({ ...prev, tagline: e.target.value }))}
            className="w-full px-3 py-2 rounded-sm border border-dark-outline bg-dark-surface-container text-dark-on-surface text-body-sm"
          />
        </div>
        <div>
          <label className="block text-label-sm text-dark-on-surface-variant mb-1">
            Copyright Text
          </label>
          <input
            type="text"
            value={footer.copyrightText || ''}
            onChange={(e) => setFooter((prev) => ({ ...prev, copyrightText: e.target.value }))}
            className="w-full px-3 py-2 rounded-sm border border-dark-outline bg-dark-surface-container text-dark-on-surface text-body-sm"
          />
        </div>
      </div>

      <PrimaryButton type="submit" disabled={saving}>
        {saving ? 'Saving...' : 'Save Changes'}
      </PrimaryButton>
    </form>
  );
}
