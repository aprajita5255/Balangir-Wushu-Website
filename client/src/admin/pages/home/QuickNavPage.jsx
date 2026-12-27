import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['cardTitle', 'shortDescription', 'cardLink', 'displayOrder'];

export default function QuickNavPage() {
  return (
    <AdminListView
      api={adminApi.home.quicknav}
      entityName="home"
      entityLabel="Quick Nav Card"
      fields={FIELDS}
      createPath="/admin/home/quicknav/new"
      editPath="/admin/home/quicknav/:id"
    />
  );
}
