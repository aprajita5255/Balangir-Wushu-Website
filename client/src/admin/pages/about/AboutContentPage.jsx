import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['heading', 'associationPreviewHeading', 'wushuPreviewHeading'];

export default function AboutContentPage() {
  return (
    <AdminListView
      api={adminApi.about}
      entityName="about"
      entityLabel="About Content"
      fields={FIELDS}
    />
  );
}
