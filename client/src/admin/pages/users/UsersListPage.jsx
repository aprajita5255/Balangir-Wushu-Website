import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['name', 'email', 'isActive', 'isPlatformAdmin'];

export default function UsersListPage() {
  return (
    <AdminListView api={adminApi.users} entityName="users" entityLabel="User" fields={FIELDS} />
  );
}
