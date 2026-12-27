import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['address', 'phone', 'email', 'officeHours'];

export default function ContactDetailsPage() {
  return (
    <AdminListView
      api={adminApi.contact}
      entityName="contact"
      entityLabel="Contact Detail"
      fields={FIELDS}
    />
  );
}
