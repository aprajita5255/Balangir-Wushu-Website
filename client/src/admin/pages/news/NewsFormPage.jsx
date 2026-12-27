import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'headline', label: 'Headline' },
  { name: 'shortSummary', label: 'Short Summary', type: 'textarea', rows: 3 },
  {
    name: 'mainPhoto',
    label: 'Main Photo',
    type: 'image',
    altField: 'mainPhotoAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'mainPhotoAlt', label: 'Image Alt Text' },
  { name: 'mainPhotoCaption', label: 'Photo Caption' },
  { name: 'date', label: 'Date' },
  { name: 'category', label: 'Category' },
  { name: 'categoryLabel', label: 'Category Label' },
  { name: 'authorSource', label: 'Author / Source' },
  { name: 'featuredStory', label: 'Featured Story', type: 'checkbox' },
  { name: 'placement', label: 'Placement' },
  { name: 'slug', label: 'Slug' },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function NewsFormPage() {
  return (
    <EntityFormPage
      api={adminApi.news}
      entityLabel="News Article"
      fields={FIELDS}
      redirectPath="/admin/news"
    />
  );
}
