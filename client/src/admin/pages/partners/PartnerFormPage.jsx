import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'name', label: 'Partner Name' },
  { name: 'description', label: 'Description', type: 'textarea', rows: 3 },
  {
    name: 'logo',
    label: 'Logo',
    type: 'image',
    altField: 'logoAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'logoAlt', label: 'Image Alt Text' },
  { name: 'website', label: 'Website' },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function PartnerFormPage() {
  return (
    <EntityFormPage
      api={adminApi.partners}
      entityLabel="Partner"
      fields={FIELDS}
      redirectPath="/admin/partners"
    />
  );
}
