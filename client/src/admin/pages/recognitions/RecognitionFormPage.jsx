import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'code', label: 'Code' },
  { name: 'subtitle', label: 'Subtitle' },
  { name: 'type', label: 'Type' },
  { name: 'organisationName', label: 'Organisation Name' },
  { name: 'shortDescription', label: 'Short Description', type: 'textarea', rows: 3 },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function RecognitionFormPage() {
  return (
    <EntityFormPage
      api={adminApi.recognitions}
      entityLabel="Recognition"
      fields={FIELDS}
      redirectPath="/admin/recognitions"
    />
  );
}
