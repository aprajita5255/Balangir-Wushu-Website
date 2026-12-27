import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['name', 'position', 'group', 'shortRoleLine', 'slug'];

export default function MembersListPage() {
  return (
    <AdminListView api={adminApi.users} entityName="members" entityLabel="Member" fields={FIELDS} />
  );
}
