import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['name', 'centreType', 'areaAddress', 'locationFilter', 'slug'];

export default function DojosListPage() {
  return (
    <AdminListView api={adminApi.dojos} entityName="dojos" entityLabel="Dojo" fields={FIELDS} />
  );
}
