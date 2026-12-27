import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['name', 'description', 'displayOrder'];

export default function PartnersListPage() {
  return (
    <AdminListView
      api={adminApi.partners}
      entityName="partners"
      entityLabel="Partner"
      fields={FIELDS}
    />
  );
}
