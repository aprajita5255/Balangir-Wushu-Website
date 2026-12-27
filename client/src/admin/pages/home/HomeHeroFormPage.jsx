import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'smallTopLine', label: 'Small Top Line' },
  { name: 'mainHeadingLine1', label: 'Main Heading Line 1' },
  { name: 'mainHeadingLine2', label: 'Main Heading Line 2' },
  { name: 'introduction', label: 'Introduction', type: 'textarea', rows: 4 },
  { name: 'mainButtonText', label: 'Main Button Text' },
  { name: 'mainButtonLink', label: 'Main Button Link' },
  { name: 'secondButtonText', label: 'Second Button Text' },
  { name: 'secondButtonLink', label: 'Second Button Link' },
  {
    name: 'heroImage',
    label: 'Hero Image',
    type: 'image',
    altField: 'heroImageAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'heroImageAlt', label: 'Image Alt Text' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
];

export default function HomeHeroFormPage() {
  return (
    <EntityFormPage
      api={adminApi.home.hero}
      entityLabel="Home Hero"
      fields={FIELDS}
      redirectPath="/admin/home/hero"
    />
  );
}
