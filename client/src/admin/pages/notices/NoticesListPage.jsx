import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['noticeTitle', 'noticeType', 'importance', 'lastDate'];

export default function NoticesListPage() {
  return (
    <AdminListView
      api={adminApi.notices}
      entityName="notices"
      entityLabel="Notice"
      fields={FIELDS}
    />
  );
}
