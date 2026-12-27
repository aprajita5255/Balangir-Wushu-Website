import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['albumName', 'category', 'albumDate', 'slug'];

export default function GalleryListPage() {
  return (
    <AdminListView
      api={adminApi.gallery}
      entityName="gallery"
      entityLabel="Gallery Album"
      fields={FIELDS}
    />
  );
}
