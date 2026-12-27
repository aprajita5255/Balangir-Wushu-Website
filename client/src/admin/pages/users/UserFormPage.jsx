import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { adminApi } from '../../services/adminApi.js';
import { PrimaryButton } from '../../../components/common/PrimaryButton.jsx';
import { PillButton } from '../../../components/common/PillButton.jsx';

export default function UserFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isEdit] = useState(!!id);
  const [values, setValues] = useState({
    name: '',
    email: '',
    role: '',
    isPlatformAdmin: false,
    isActive: true,
    password: '',
  });
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = useCallback(async () => {
    try {
      const [roleRes] = await Promise.all([adminApi.roles.list()]);
      setRoles(roleRes.data || []);
      if (isEdit && id) {
        const res = await adminApi.users.get(id);
        const u = res.data || {};
        setValues({
          name: u.name || '',
          email: u.email || '',
          role: u.role?._id || u.role || '',
          isPlatformAdmin: u.isPlatformAdmin || false,
          isActive: u.isActive !== false,
          password: '',
        });
      }
    } catch (err) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  }, [isEdit, id]);

  useEffect(() => {
    let mounted = true;
    Promise.resolve().then(() =>
      loadData().then(() => {
        if (mounted) setLoading(false);
      })
    );
    return () => {
      mounted = false;
    };
  }, [loadData]);

  const handleChange = (field, value) => {
    setValues({ ...values, [field]: value });
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const payload = {
        name: values.name,
        email: values.email,
        role: values.role,
        isPlatformAdmin: values.isPlatformAdmin,
        isActive: values.isActive,
      };
      if (values.password) payload.password = values.password;

      if (isEdit) {
        await adminApi.users.update(id, payload);
      } else {
        await adminApi.users.create(payload);
      }
      navigate('/admin/users');
    } catch (err) {
      setError(err.message || 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this user?')) return;
    try {
      await adminApi.users.delete(id);
      navigate('/admin/users');
    } catch (err) {
      setError(err.message || 'Delete failed');
    }
  };

  const handleToggleStatus = async () => {
    try {
      await adminApi.users.toggleStatus(id);
      setValues({ ...values, isActive: !values.isActive });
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
      {isEdit ? (
        <>
          <div className="flex items-center gap-2 mb-6">
            <PillButton href="/admin/users">
              <span className="material-symbols-outlined text-base">arrow_back</span>
              Back
            </PillButton>
            <h2 className="text-display-lg font-heading font-medium text-dark-on-surface">
              Edit User
            </h2>
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center gap-2 mb-6">
            <PillButton href="/admin/users">
              <span className="material-symbols-outlined text-base">arrow_back</span>
              Back
            </PillButton>
            <h2 className="text-display-lg font-heading font-medium text-dark-on-surface">
              Create User
            </h2>
          </div>
        </>
      )}

      {error && (
        <div className="rounded-sm border border-error/50 bg-error/10 p-4 text-body-sm text-error mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5 max-w-2xl">
        <div className="flex flex-col gap-1.5">
          <label className="text-label-md text-dark-on-surface">Full Name</label>
          <input
            type="text"
            className="w-full px-4 py-2.5 rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            required
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-label-md text-dark-on-surface">Email Address</label>
          <input
            type="email"
            className="w-full px-4 py-2.5 rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            required
          />
        </div>
        {!isEdit && (
          <div className="flex flex-col gap-1.5">
            <label className="text-label-md text-dark-on-surface">Password</label>
            <input
              type="password"
              className="w-full px-4 py-2.5 rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
              value={values.password}
              onChange={(e) => handleChange('password', e.target.value)}
              required
              minLength={8}
            />
          </div>
        )}
        <div className="flex flex-col gap-1.5">
          <label className="text-label-md text-dark-on-surface">Assign Role</label>
          <select
            className="w-full px-4 py-2.5 rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
            value={values.role}
            onChange={(e) => handleChange('role', e.target.value)}
            required
          >
            <option value="">Select a role</option>
            {roles.map((r) => (
              <option key={r._id} value={r._id}>
                {r.name} {r.isPlatformAdmin ? ' (Platform)' : ''}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-3">
          <input
            id="isPlatformAdmin"
            type="checkbox"
            checked={values.isPlatformAdmin}
            onChange={(e) => handleChange('isPlatformAdmin', e.target.checked)}
            className="w-4 h-4 rounded border border-dark-outline bg-dark-surface text-primary focus:ring-1 focus:ring-primary mt-0.5"
          />
          <label
            htmlFor="isPlatformAdmin"
            className="text-body-sm text-dark-on-surface cursor-pointer"
          >
            Platform Admin
          </label>
        </div>
        <div className="flex items-center gap-3">
          <input
            id="isActive"
            type="checkbox"
            checked={values.isActive}
            onChange={(e) => handleChange('isActive', e.target.checked)}
            className="w-4 h-4 rounded border border-dark-outline bg-dark-surface text-primary focus:ring-1 focus:ring-primary mt-0.5"
          />
          <label htmlFor="isActive" className="text-body-sm text-dark-on-surface cursor-pointer">
            Account Active
          </label>
        </div>

        <div className="flex items-center gap-4 pt-4">
          <PrimaryButton type="submit" disabled={loading} className="w-auto">
            {loading ? 'Saving…' : 'Save User'}
          </PrimaryButton>
          {isEdit && (
            <>
              <button
                type="button"
                onClick={handleToggleStatus}
                className={`px-4 py-2 rounded-sm border border-dark-outline text-dark-on-surface-variant hover:bg-dark-surface-container-high ${!values.isActive ? 'text-primary' : ''}`}
              >
                {values.isActive ? 'Deactivate' : 'Activate'}
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-error/50 text-error hover:bg-error/10"
              >
                <span className="material-symbols-outlined text-xs">delete</span>
              </button>
            </>
          )}
          <PillButton href="/admin/users" className="w-auto">
            Cancel
          </PillButton>
        </div>
      </form>
    </div>
  );
}
