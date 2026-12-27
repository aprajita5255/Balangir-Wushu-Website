import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['name', 'description', 'isPlatformAdmin'];

export default function RolesListPage() {
  return (
    <AdminListView api={adminApi.roles} entityName="roles" entityLabel="Role" fields={FIELDS} />
  );
}
