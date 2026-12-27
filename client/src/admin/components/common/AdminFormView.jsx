import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { PrimaryButton } from '../../../components/common/PrimaryButton.jsx';
import { PillButton } from '../../../components/common/PillButton.jsx';
import { ImageUpload } from './ImageUpload.jsx';

export function AdminFormView({
  api,
  entityLabel,
  fields,
  idField = '_id',
  initialValues = {},
  onSuccess,
  redirectPath,
}) {
  const [values, setValues] = useState(initialValues);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = useCallback(
    (field, value) => {
      setValues({ ...values, [field]: value });
      setError(null);
    },
    [values]
  );

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      setError(null);
      setLoading(true);
      try {
        const res = (await values[idField])
          ? api.update(values[idField], values)
          : api.create(values);
        if (onSuccess) onSuccess(res.data);
        if (redirectPath) navigate(redirectPath);
      } catch (err) {
        setError(err.message || 'Save failed');
      } finally {
        setLoading(false);
      }
    },
    [api, values, idField, onSuccess, redirectPath, navigate]
  );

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
        {fields.map((f) => {
          if (f.type === 'image') {
            const currentValue = values[f.name] || '';
            const currentAlt = values[f.altField || `${f.name}Alt`] || '';
            return (
              <div key={f.name} className="flex flex-col gap-3">
                <ImageUpload
                  value={currentValue}
                  alt={currentAlt}
                  onChange={(url, publicId, alt) => {
                    const updates = {
                      ...values,
                      [f.name]: url,
                      [f.altField || `${f.name}Alt`]: alt,
                    };
                    if (publicId) updates[f.publicIdField || 'cloudinaryPublicId'] = publicId;
                    setValues(updates);
                    setError(null);
                  }}
                />
              </div>
            );
          }
          if (f.type === 'textarea') {
            return (
              <div key={f.name} className="flex flex-col gap-1.5">
                <label className="text-label-md text-dark-on-surface">{f.label}</label>
                <textarea
                  id={f.name}
                  rows={f.rows || 4}
                  className="w-full px-4 py-2.5 rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  value={values[f.name] || ''}
                  onChange={(e) => handleChange(f.name, e.target.value)}
                  required={f.required}
                />
              </div>
            );
          }
          if (f.type === 'checkbox') {
            return (
              <div key={f.name} className="flex items-start gap-3 pt-1">
                <input
                  id={f.name}
                  type="checkbox"
                  checked={values[f.name] === true}
                  onChange={(e) => handleChange(f.name, e.target.checked)}
                  className="w-4 h-4 rounded border border-dark-outline bg-dark-surface text-primary focus:ring-1 focus:ring-primary mt-0.5"
                />
                <label
                  htmlFor={f.name}
                  className="text-body-sm text-dark-on-surface cursor-pointer"
                >
                  {f.label}
                </label>
              </div>
            );
          }
          if (f.type === 'select') {
            return (
              <div key={f.name} className="flex flex-col gap-1.5">
                <label className="text-label-md text-dark-on-surface">{f.label}</label>
                <select
                  id={f.name}
                  className="w-full px-4 py-2.5 rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                  value={values[f.name] || ''}
                  onChange={(e) => handleChange(f.name, e.target.value)}
                >
                  <option value="">Select {f.label}</option>
                  {f.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            );
          }
          return (
            <div key={f.name} className="flex flex-col gap-1.5">
              <label className="text-label-md text-dark-on-surface">{f.label}</label>
              <input
                id={f.name}
                type={f.inputType || 'text'}
                className="w-full px-4 py-2.5 rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                value={values[f.name] || ''}
                onChange={(e) => handleChange(f.name, e.target.value)}
                required={f.required}
                placeholder={f.placeholder}
              />
            </div>
          );
        })}
        <div className="flex items-center gap-4 pt-4">
          <PrimaryButton type="submit" disabled={loading} className="w-auto">
            {loading ? 'Saving…' : 'Save Changes'}
          </PrimaryButton>
          {redirectPath && (
            <PillButton href={redirectPath} className="w-auto">
              Cancel
            </PillButton>
          )}
        </div>
      </form>
    </div>
  );
}
