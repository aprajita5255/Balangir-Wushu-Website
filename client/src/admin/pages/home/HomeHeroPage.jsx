import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  'smallTopLine',
  'mainHeadingLine1',
  'mainHeadingLine2',
  'introduction',
  'heroImage',
];

export default function HomeHeroPage() {
  return (
    <AdminListView
      api={adminApi.home.hero}
      entityName="home"
      entityLabel="Home Hero"
      fields={FIELDS}
      createPath="/admin/home/hero/new"
      editPath="/admin/home/hero/:id"
    />
  );
}
