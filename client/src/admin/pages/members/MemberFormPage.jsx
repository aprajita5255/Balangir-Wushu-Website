import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'name', label: 'Name' },
  { name: 'position', label: 'Position' },
  { name: 'group', label: 'Group' },
  { name: 'shortRoleLine', label: 'Short Role Line' },
  {
    name: 'photo',
    label: 'Photo',
    type: 'image',
    altField: 'photoAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'photoAlt', label: 'Image Alt Text' },
  { name: 'badge', label: 'Badge' },
  { name: 'designation', label: 'Designation' },
  { name: 'bio', label: 'Bio', type: 'textarea', rows: 4 },
  { name: 'role', label: 'Role' },
  { name: 'experience', label: 'Experience' },
  { name: 'contributions', label: 'Contributions' },
  { name: 'slug', label: 'Slug' },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function MemberFormPage() {
  return (
    <EntityFormPage
      api={adminApi.members}
      entityLabel="Member"
      fields={FIELDS}
      redirectPath="/admin/members"
    />
  );
}
