import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'cardTitle', label: 'Card Title' },
  { name: 'shortDescription', label: 'Short Description', type: 'textarea', rows: 3 },
  {
    name: 'cardImage',
    label: 'Card Image',
    type: 'image',
    altField: 'cardImageAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'cardImageAlt', label: 'Image Alt Text' },
  { name: 'cardLink', label: 'Card Link' },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function QuickNavFormPage() {
  return (
    <EntityFormPage
      api={adminApi.home.quicknav}
      entityLabel="Quick Nav Card"
      fields={FIELDS}
      redirectPath="/admin/home/quicknav"
    />
  );
}
