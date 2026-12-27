import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'sectionHeading', label: 'Section Heading' },
  { name: 'brochureTitle', label: 'Brochure Title' },
  { name: 'shortDescription', label: 'Short Description', type: 'textarea', rows: 3 },
  {
    name: 'coverPhoto',
    label: 'Cover Photo',
    type: 'image',
    altField: 'coverPhotoAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'coverPhotoAlt', label: 'Image Alt Text' },
  { name: 'brochureFileLink', label: 'Brochure File Link' },
  { name: 'buttonText', label: 'Button Text' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function BrochureFormPage() {
  return (
    <EntityFormPage
      api={adminApi.brochure}
      entityLabel="Brochure"
      fields={FIELDS}
      redirectPath="/admin/brochure"
    />
  );
}
