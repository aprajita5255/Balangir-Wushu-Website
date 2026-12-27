import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'title', label: 'Title' },
  { name: 'content', label: 'Content', type: 'textarea', rows: 4 },
  { name: 'date', label: 'Date' },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function LiveUpdateFormPage() {
  return (
    <EntityFormPage
      api={adminApi.liveupdates}
      entityLabel="Live Update"
      fields={FIELDS}
      redirectPath="/admin/liveupdates"
    />
  );
}
