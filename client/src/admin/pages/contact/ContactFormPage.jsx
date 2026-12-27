import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'address', label: 'Address' },
  { name: 'phone', label: 'Phone' },
  { name: 'email', label: 'Email' },
  { name: 'officeHours', label: 'Office Hours' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function ContactFormPage() {
  return (
    <EntityFormPage
      api={adminApi.contact}
      entityLabel="Contact Detail"
      fields={FIELDS}
      redirectPath="/admin/contact"
    />
  );
}
