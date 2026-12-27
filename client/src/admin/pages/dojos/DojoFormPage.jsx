import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'name', label: 'Dojo Name' },
  { name: 'centreType', label: 'Centre Type' },
  { name: 'areaAddress', label: 'Area Address' },
  { name: 'locationFilter', label: 'Location Filter' },
  { name: 'trainingSummary', label: 'Training Summary' },
  { name: 'shortDescription', label: 'Short Description', type: 'textarea', rows: 3 },
  {
    name: 'photo',
    label: 'Photo',
    type: 'image',
    altField: 'photoAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'photoAlt', label: 'Image Alt Text' },
  { name: 'fullAddress', label: 'Full Address' },
  { name: 'mapLink', label: 'Map Link' },
  { name: 'disciplinesOffered', label: 'Disciplines Offered' },
  { name: 'trainingDays', label: 'Training Days' },
  { name: 'morningSession', label: 'Morning Session' },
  { name: 'eveningSession', label: 'Evening Session' },
  { name: 'facilities', label: 'Facilities' },
  { name: 'contactInfo', label: 'Contact Info' },
  { name: 'slug', label: 'Slug' },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function DojoFormPage() {
  return (
    <EntityFormPage
      api={adminApi.dojos}
      entityLabel="Dojo"
      fields={FIELDS}
      redirectPath="/admin/dojos"
    />
  );
}
