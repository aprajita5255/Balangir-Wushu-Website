import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'name', label: 'Name' },
  { name: 'role', label: 'Role' },
  { name: 'category', label: 'Category' },
  { name: 'categoryLabel', label: 'Category Label' },
  { name: 'quote', label: 'Quote', type: 'textarea', rows: 4 },
  { name: 'story', label: 'Story', type: 'textarea', rows: 4 },
  {
    name: 'photo',
    label: 'Photo',
    type: 'image',
    altField: 'photoAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'photoAlt', label: 'Image Alt Text' },
  { name: 'status', label: 'Status' },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function TestimonialFormPage() {
  return (
    <EntityFormPage
      api={adminApi.testimonials}
      entityLabel="Testimonial"
      fields={FIELDS}
      redirectPath="/admin/testimonials"
    />
  );
}
