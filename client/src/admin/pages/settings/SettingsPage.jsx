import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['address', 'email', 'phone'];

export default function SettingsPage() {
  return (
    <AdminListView
      api={adminApi.contact}
      entityName="contact"
      entityLabel="Contact & Site Details"
      fields={FIELDS}
    />
  );
}
