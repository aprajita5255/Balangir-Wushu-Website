import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['title', 'content', 'date', 'displayOrder'];

export default function LiveUpdatesListPage() {
  return (
    <AdminListView
      api={adminApi.liveupdates}
      entityName="liveupdates"
      entityLabel="Live Update"
      fields={FIELDS}
    />
  );
}
