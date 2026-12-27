import { useState, useEffect, useCallback } from 'react';
import { PrimaryButton } from '../../../components/common/PrimaryButton.jsx';
import { PillButton } from '../../../components/common/PillButton.jsx';

export function AdminListView({ api, entityName, entityLabel, fields = [], createPath, editPath }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.list({ page, limit: 20 });
      setItems(res.data || []);
      setTotal(res.total || 0);
    } catch (err) {
      setError(err.message || 'Failed to load');
    } finally {
      setLoading(false);
    }
  }, [api, page]);

  useEffect(() => {
    let mounted = true;
    Promise.resolve()
      .then(() => load())
      .then(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [load]);

  const handleDelete = async (id) => {
    if (!window.confirm(`Delete this ${entityLabel}?`)) return;
    try {
      await api.delete(id);
      load();
    } catch (err) {
      setError(err.message || 'Delete failed');
    }
  };

  const handleToggle = async (item) => {
    try {
      await api.toggleVisibility(item._id);
      load();
    } catch (err) {
      setError(err.message || 'Toggle failed');
    }
  };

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
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-display-lg font-heading font-medium text-dark-on-surface">
            {entityLabel}
          </h2>
          <p className="text-body-sm text-dark-on-surface-variant">
            Manage {entityLabel.toLowerCase()}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <PillButton
            href={createPath || `/admin/${entityName}/new`}
            className="hidden sm:inline-flex"
          >
            <span className="material-symbols-outlined text-base" aria-hidden="true">
              add
            </span>
            Add {entityLabel}
          </PillButton>
        </div>
      </div>

      {error && (
        <div className="rounded-sm border border-error/50 bg-error/10 p-4 text-body-sm text-error mb-6">
          {error}
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border border-dark-outline-variant">
          <thead>
            <tr className="bg-dark-surface-container-high text-left text-label-sm text-dark-on-surface-variant uppercase tracking-wider">
              <th className="p-4 border-b border-dark-outline-variant">ID</th>
              {fields.map((f) => (
                <th key={f} className="p-4 border-b border-dark-outline-variant">
                  {f}
                </th>
              ))}
              <th className="p-4 border-b border-dark-outline-variant">Visible</th>
              <th className="p-4 border-b border-dark-outline-variant">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr
                key={item._id}
                className="bg-dark-surface-container border-b border-dark-outline-variant hover:bg-dark-surface-container-high/50 transition-colors"
              >
                <td className="p-4 text-mono-sm text-dark-on-surface-variant">{item._id}</td>
                {fields.map((f) => (
                  <td key={f} className="p-4 text-body-sm text-dark-on-surface">
                    {item[f] || '-'}
                  </td>
                ))}
                <td className="p-4">
                  <button
                    type="button"
                    onClick={() => handleToggle(item)}
                    className={`inline-flex items-center justify-center w-8 h-8 rounded-sm ${
                      item.isVisible !== false
                        ? 'bg-primary text-on-primary'
                        : 'border border-dark-outline text-dark-on-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined text-xs">
                      {item.isVisible !== false ? 'check' : 'block'}
                    </span>
                  </button>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <PillButton
                      href={
                        editPath
                          ? editPath.replace(':id', item._id)
                          : `/admin/${entityName}/${item._id}`
                      }
                      size="small"
                    >
                      <span className="material-symbols-outlined text-xs" aria-hidden="true">
                        edit
                      </span>
                    </PillButton>
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-error/50 text-error hover:bg-error/10"
                    >
                      <span className="material-symbols-outlined text-xs">delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td
                  className="p-8 text-center text-dark-on-surface-variant"
                  colSpan={fields.length + 4}
                >
                  No {entityLabel.toLowerCase()} found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {total > 20 && (
        <div className="mt-6 flex items-center justify-between">
          <p className="text-body-sm text-dark-on-surface-variant">
            Showing {items.length} of {total}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage(page - 1)}
              className="px-4 py-2 rounded-sm border border-dark-outline text-dark-on-surface-variant hover:bg-dark-surface-container-high disabled:opacity-50"
            >
              Prev
            </button>
            <span className="px-2 text-body-sm text-dark-on-surface-variant">{page}</span>
            <button
              type="button"
              disabled={page * 20 >= total}
              onClick={() => setPage(page + 1)}
              className="px-4 py-2 rounded-sm border border-dark-outline text-dark-on-surface-variant hover:bg-dark-surface-container-high disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminFormView({
  api,
  entityLabel,
  fields,
  idField = '_id',
  initialValues = {},
  onSuccess,
}) {
  const [values, setValues] = useState(initialValues);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (field) => (e) => {
    setValues({ ...values, [field]: e.target.value });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = (await values[idField])
        ? api.update(values[idField], values)
        : api.create(values);
      if (onSuccess) onSuccess(res.data);
    } catch (err) {
      setError(err.message || 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-display-lg font-heading font-medium text-dark-on-surface mb-2">
        {values[idField] ? 'Edit' : 'Create'} {entityLabel}
      </h2>
      <p className="text-body-sm text-dark-on-surface-variant mb-6">
        {values[idField] ? 'Modify existing record' : 'Add new record'}
      </p>

      {error && (
        <div className="rounded-sm border border-error/50 bg-error/10 p-4 text-body-sm text-error mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
        {fields.map((f) => (
          <div key={f} className="flex flex-col gap-1.5">
            <label className="text-label-md text-dark-on-surface">{f}</label>
            <input
              id={f}
              className="w-full px-4 py-2.5 rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              value={values[f] || ''}
              onChange={handleChange(f)}
            />
          </div>
        ))}
        <div className="flex items-center gap-4 pt-4">
          <PrimaryButton type="submit" disabled={loading} className="w-auto">
            {loading ? 'Saving…' : 'Save Changes'}
          </PrimaryButton>
        </div>
      </form>
    </div>
  );
}
