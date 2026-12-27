import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['athleteName', 'achievementTitle', 'level', 'medal', 'date'];

export default function AchievementsListPage() {
  return (
    <AdminListView
      api={adminApi.achievements}
      entityName="achievements"
      entityLabel="Achievement"
      fields={FIELDS}
    />
  );
}
