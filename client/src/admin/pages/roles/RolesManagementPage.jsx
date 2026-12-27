import { useState, useEffect, useCallback } from 'react';
import { adminApi } from '../../services/adminApi.js';
import { PrimaryButton } from '../../../components/common/PrimaryButton.jsx';
import { PillButton } from '../../../components/common/PillButton.jsx';

const PERMISSION_ACTIONS = ['view', 'create', 'edit', 'hide', 'delete'];

export default function RolesManagementPage() {
  const [roles, setRoles] = useState([]);
  const [permissions, setPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formMode, setFormMode] = useState('list'); // 'list' | 'create' | 'edit'
  const [editingRole, setEditingRole] = useState(null);
  const [roleName, setRoleName] = useState('');
  const [roleDesc, setRoleDesc] = useState('');
  const [rolePermissions, setRolePermissions] = useState({});

  const loadRoles = useCallback(async () => {
    try {
      const [rolesRes, permsRes] = await Promise.all([
        adminApi.roles.list(),
        adminApi.permissions.list(),
      ]);
      setRoles(rolesRes.data || []);
      setPermissions(permsRes.data || []);
    } catch (err) {
      setError(err.message || 'Failed to load roles');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    Promise.resolve().then(() =>
      loadRoles().then(() => {
        if (mounted) setLoading(false);
      })
    );
    return () => {
      mounted = false;
    };
  }, [loadRoles]);

  const groupedPermissions = useCallback(() => {
    const groups = {};
    (permissions || []).forEach((p) => {
      if (!groups[p.page]) groups[p.page] = [];
      groups[p.page].push(p.action);
    });
    return groups;
  }, [permissions]);

  const handleCreateRole = () => {
    setFormMode('create');
    setEditingRole(null);
    setRoleName('');
    setRoleDesc('');
    setRolePermissions({});
  };

  const handleEditRole = (role) => {
    setFormMode('edit');
    setEditingRole(role);
    setRoleName(role.name || '');
    setRoleDesc(role.description || '');
    const perms = {};
    (role.permissions || []).forEach((p) => {
      perms[p.page] = p.actions || [];
    });
    setRolePermissions(perms);
  };

  const togglePermission = (page, action) => {
    setRolePermissions((prev) => {
      const actions = prev[page] ? [...prev[page]] : [];
      const idx = actions.indexOf(action);
      if (idx >= 0) actions.splice(idx, 1);
      else actions.push(action);
      return { ...prev, [page]: actions };
    });
  };

  const isChecked = (page, action) => {
    return (rolePermissions[page] || []).includes(action);
  };

  const handleSaveRole = async () => {
    if (!roleName.trim()) {
      setError('Role name is required');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const permsArray = Object.entries(rolePermissions).map(([page, actions]) => ({
        page,
        actions,
      }));
      if (formMode === 'create') {
        await adminApi.roles.create({
          name: roleName,
          description: roleDesc,
          permissions: permsArray,
        });
      } else {
        await adminApi.roles.update(editingRole._id, {
          name: roleName,
          description: roleDesc,
          permissions: permsArray,
        });
      }
      setFormMode('list');
      await loadRoles();
    } catch (err) {
      setError(err.message || 'Save failed');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteRole = async (id) => {
    if (!window.confirm('Delete this role?')) return;
    try {
      await adminApi.roles.delete(id);
      await loadRoles();
    } catch (err) {
      setError(err.message || 'Delete failed');
    }
  };

  const pages = groupedPermissions();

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
      {formMode === 'list' ? (
        <>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-display-lg font-heading font-medium text-dark-on-surface">
                Roles & Permissions
              </h2>
              <p className="text-body-sm text-dark-on-surface-variant">
                Manage roles and assign permissions
              </p>
            </div>
            <PrimaryButton onClick={handleCreateRole} className="w-auto">
              <span className="material-symbols-outlined text-base" aria-hidden="true">
                add
              </span>
              Create Role
            </PrimaryButton>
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
                  <th className="p-4 border-b border-dark-outline-variant">Role</th>
                  <th className="p-4 border-b border-dark-outline-variant">Description</th>
                  <th className="p-4 border-b border-dark-outline-variant">Type</th>
                  <th className="p-4 border-b border-dark-outline-variant">Users</th>
                  <th className="p-4 border-b border-dark-outline-variant">Actions</th>
                </tr>
              </thead>
              <tbody>
                {roles.map((role) => (
                  <tr
                    key={role._id}
                    className="bg-dark-surface-container border-b border-dark-outline-variant hover:bg-dark-surface-container-high/50 transition-colors"
                  >
                    <td className="p-4 text-body-sm text-dark-on-surface font-medium">
                      {role.name}
                    </td>
                    <td className="p-4 text-body-sm text-dark-on-surface-variant">
                      {role.description || '-'}
                    </td>
                    <td className="p-4 text-body-sm text-dark-on-surface-variant">
                      {role.isSystem ? 'System' : 'Custom'}
                    </td>
                    <td className="p-4 text-body-sm text-dark-on-surface-variant">
                      {role.assignedUserCount || 0}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2">
                        {!role.isSystem && (
                          <PillButton
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handleEditRole(role);
                            }}
                            size="small"
                          >
                            <span className="material-symbols-outlined text-xs">edit</span>
                          </PillButton>
                        )}
                        {!role.isSystem && (
                          <button
                            type="button"
                            onClick={() => handleDeleteRole(role._id)}
                            className="inline-flex items-center justify-center w-8 h-8 rounded-sm border border-error/50 text-error hover:bg-error/10"
                          >
                            <span className="material-symbols-outlined text-xs">delete</span>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {roles.length === 0 && (
                  <tr>
                    <td className="p-8 text-center text-dark-on-surface-variant" colSpan={5}>
                      No roles found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <>
          <div className="flex items-center gap-2 mb-6">
            <PillButton
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setFormMode('list');
              }}
            >
              <span className="material-symbols-outlined text-base">arrow_back</span>
              Back
            </PillButton>
            <h2 className="text-display-lg font-heading font-medium text-dark-on-surface">
              {formMode === 'create' ? 'Create Role' : 'Edit Role'}
            </h2>
          </div>

          {error && (
            <div className="rounded-sm border border-error/50 bg-error/10 p-4 text-body-sm text-error mb-6">
              {error}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSaveRole();
            }}
            className="space-y-6 max-w-2xl"
          >
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md text-dark-on-surface">Role Name</label>
              <input
                type="text"
                className="w-full px-4 py-2.5 rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                value={roleName}
                onChange={(e) => setRoleName(e.target.value)}
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-label-md text-dark-on-surface">Description</label>
              <textarea
                rows={3}
                className="w-full px-4 py-2.5 rounded-sm border border-dark-outline bg-dark-surface text-dark-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none"
                value={roleDesc}
                onChange={(e) => setRoleDesc(e.target.value)}
              />
            </div>

            <div className="border border-dark-outline-variant rounded-md p-4 bg-dark-surface-container">
              <h3 className="text-label-md font-medium text-dark-on-surface mb-4">Permissions</h3>
              <p className="text-body-xs text-dark-on-surface-variant mb-4">
                Select actions for each page. A user cannot grant permissions they do not possess.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.entries(pages).map(([page, _actions]) => (
                  <div key={page} className="flex flex-col gap-2">
                    <h4 className="text-label-sm font-medium text-dark-on-surface uppercase tracking-wider">
                      {page}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {PERMISSION_ACTIONS.map((action) => (
                        <label
                          key={action}
                          className="flex items-center gap-2 text-body-sm text-dark-on-surface-variant cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={isChecked(page, action)}
                            onChange={() => togglePermission(page, action)}
                            className="w-4 h-4 rounded border border-dark-outline bg-dark-surface text-primary focus:ring-1 focus:ring-primary"
                          />
                          {action}
                        </label>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <PrimaryButton type="submit" disabled={loading} className="w-auto">
                {loading ? 'Saving…' : 'Save Role'}
              </PrimaryButton>
              <PillButton
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setFormMode('list');
                }}
                className="w-auto"
              >
                Cancel
              </PillButton>
            </div>
          </form>
        </>
      )}
    </div>
  );
}
