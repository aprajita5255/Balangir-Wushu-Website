import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['eventName', 'eventType', 'startDate', 'endDate', 'slug'];

export default function EventsListPage() {
  return (
    <AdminListView api={adminApi.events} entityName="events" entityLabel="Event" fields={FIELDS} />
  );
}
