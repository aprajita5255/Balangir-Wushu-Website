import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'albumName', label: 'Album Name' },
  { name: 'category', label: 'Category' },
  { name: 'shortDescription', label: 'Short Description', type: 'textarea', rows: 3 },
  {
    name: 'coverPhoto',
    label: 'Cover Photo',
    type: 'image',
    altField: 'coverPhotoAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'coverPhotoAlt', label: 'Image Alt Text' },
  { name: 'albumDate', label: 'Album Date' },
  { name: 'featuredAlbum', label: 'Featured Album', type: 'checkbox' },
  { name: 'photoCountLabel', label: 'Photo Count Label' },
  { name: 'slug', label: 'Slug' },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function GalleryFormPage() {
  return (
    <EntityFormPage
      api={adminApi.gallery}
      entityLabel="Gallery Album"
      fields={FIELDS}
      redirectPath="/admin/gallery"
    />
  );
}
