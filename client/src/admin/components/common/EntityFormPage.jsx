import { useEffect, useState } from 'react';
import { AdminFormView } from '../../components/common/AdminFormView.jsx';

export function EntityFormPage({
  api,
  entityLabel,
  fields,
  idField = '_id',
  redirectPath,
  fetchOne,
}) {
  const [initialValues, setInitialValues] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await fetchOne();
        if (mounted) setInitialValues(res.data || {});
      } catch {
        if (mounted) setInitialValues({});
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [fetchOne]);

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
    <AdminFormView
      api={api}
      entityLabel={entityLabel}
      fields={fields}
      idField={idField}
      initialValues={initialValues}
      redirectPath={redirectPath}
    />
  );
}
