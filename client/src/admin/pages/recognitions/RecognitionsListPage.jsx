import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['code', 'type', 'organisationName', 'displayOrder'];

export default function RecognitionsListPage() {
  return (
    <AdminListView
      api={adminApi.recognitions}
      entityName="recognitions"
      entityLabel="Recognition"
      fields={FIELDS}
    />
  );
}
