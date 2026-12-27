import { useState, useEffect, useCallback } from 'react';
import { adminApi } from '../../services/adminApi.js';

export default function EnquiriesListPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setError(null);
    try {
      const res = await adminApi.submissions.enquiries.list();
      setItems(res.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load enquiries');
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

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this visitor enquiry?')) return;
    try {
      await adminApi.submissions.enquiries.delete(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete enquiry');
    }
  };

  if (loading) {
    return <p className="text-body-sm text-dark-on-surface-variant">Loading enquiries...</p>;
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-display-lg font-heading font-medium text-dark-on-surface">
          Visitor Enquiries
        </h2>
        <p className="text-body-sm text-dark-on-surface-variant">
          View and delete visitor contact submissions (read-only)
        </p>
      </div>

      {error && (
        <div className="rounded-sm border border-error/50 bg-error/10 p-4 text-body-sm text-error mb-6">
          {error}
        </div>
      )}

      {items.length === 0 ? (
        <div className="rounded-sm border border-dark-outline-variant bg-dark-surface p-8 text-center text-body-sm text-dark-on-surface-variant">
          No visitor enquiries found.
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item._id}
              className="rounded-sm border border-dark-outline-variant bg-dark-surface p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-title-md font-medium text-dark-on-surface">
                    {item.fullName}
                  </span>
                  <span className="text-label-sm text-dark-on-surface-variant">{item.email}</span>
                  {item.phone && (
                    <span className="text-label-sm text-dark-on-surface-variant">{item.phone}</span>
                  )}
                  {item.topic && (
                    <span className="px-2 py-0.5 text-label-xs rounded-full border border-dark-outline bg-dark-surface-container text-dark-on-surface-variant">
                      {item.topic}
                    </span>
                  )}
                </div>
                <p className="text-body-sm text-dark-on-surface-variant whitespace-pre-wrap">
                  {item.message}
                </p>
                {item.submittedAt && (
                  <p className="text-label-xs text-dark-on-surface-variant">
                    Submitted: {new Date(item.submittedAt).toLocaleString()}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item._id)}
                className="px-3 py-1.5 rounded-sm border border-error/50 text-label-sm text-error hover:bg-error/10 transition-colors shrink-0"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
