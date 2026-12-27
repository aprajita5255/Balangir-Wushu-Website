import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['headline', 'category', 'date', 'slug'];

export default function NewsListPage() {
  return (
    <AdminListView
      api={adminApi.news}
      entityName="news"
      entityLabel="News Article"
      fields={FIELDS}
    />
  );
}
