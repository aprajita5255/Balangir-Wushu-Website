import { useState, useEffect, useCallback } from 'react';
import { adminApi } from '../../services/adminApi.js';
import { PrimaryButton } from '../../../components/common/PrimaryButton.jsx';

export default function PlatformSettingsPage() {
  const [settings, setSettings] = useState([]);
  const [keyInput, setKeyInput] = useState('');
  const [valueInput, setValueInput] = useState('');
  const [categoryInput, setCategoryInput] = useState('global');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const res = await adminApi.settings.list();
      setSettings(res.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load platform settings');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    Promise.resolve().then(() => {
      if (mounted) load();
    });
    return () => {
      mounted = false;
    };
  }, [load]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!keyInput.trim()) {
      setError('Setting key is required');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await adminApi.settings.create({
        key: keyInput.trim(),
        value: valueInput,
        category: categoryInput,
      });
      setKeyInput('');
      setValueInput('');
      await load();
    } catch (err) {
      setError(err.message || 'Failed to save platform setting');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <p className="text-body-sm text-dark-on-surface-variant">Loading platform settings...</p>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-display-lg font-heading font-medium text-dark-on-surface">
          Platform Settings
        </h2>
        <p className="text-body-sm text-dark-on-surface-variant">
          Platform Admin only global branding and system settings
        </p>
      </div>

      {error && (
        <div className="rounded-sm border border-error/50 bg-error/10 p-4 text-body-sm text-error">
          {error}
        </div>
      )}

      <form
        onSubmit={handleSave}
        className="rounded-sm border border-dark-outline-variant bg-dark-surface p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
      >
        <div>
          <label className="block text-label-sm text-dark-on-surface-variant mb-1">Key</label>
          <input
            type="text"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="e.g. site.theme"
            className="w-full px-3 py-2 rounded-sm border border-dark-outline bg-dark-surface-container text-dark-on-surface text-body-sm"
          />
        </div>
        <div>
          <label className="block text-label-sm text-dark-on-surface-variant mb-1">Value</label>
          <input
            type="text"
            value={valueInput}
            onChange={(e) => setValueInput(e.target.value)}
            className="w-full px-3 py-2 rounded-sm border border-dark-outline bg-dark-surface-container text-dark-on-surface text-body-sm"
          />
        </div>
        <div>
          <label className="block text-label-sm text-dark-on-surface-variant mb-1">Category</label>
          <input
            type="text"
            value={categoryInput}
            onChange={(e) => setCategoryInput(e.target.value)}
            className="w-full px-3 py-2 rounded-sm border border-dark-outline bg-dark-surface-container text-dark-on-surface text-body-sm"
          />
        </div>
        <PrimaryButton type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save Setting'}
        </PrimaryButton>
      </form>

      <div className="rounded-sm border border-dark-outline-variant bg-dark-surface overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-dark-surface-container-high text-left text-label-sm text-dark-on-surface-variant uppercase">
              <th className="p-4 border-b border-dark-outline-variant">Key</th>
              <th className="p-4 border-b border-dark-outline-variant">Value</th>
              <th className="p-4 border-b border-dark-outline-variant">Category</th>
            </tr>
          </thead>
          <tbody>
            {settings.length === 0 ? (
              <tr>
                <td
                  colSpan={3}
                  className="p-6 text-center text-body-sm text-dark-on-surface-variant"
                >
                  No platform settings configured.
                </td>
              </tr>
            ) : (
              settings.map((s) => (
                <tr key={s._id || s.key} className="border-b border-dark-outline-variant">
                  <td className="p-4 text-body-sm text-dark-on-surface font-mono">{s.key}</td>
                  <td className="p-4 text-body-sm text-dark-on-surface-variant">
                    {typeof s.value === 'object' ? JSON.stringify(s.value) : String(s.value ?? '')}
                  </td>
                  <td className="p-4 text-label-sm text-dark-on-surface-variant">{s.category}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
