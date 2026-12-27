import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['question', 'category', 'displayOrder'];

export default function FaqsListPage() {
  return <AdminListView api={adminApi.faqs} entityName="faqs" entityLabel="FAQ" fields={FIELDS} />;
}
