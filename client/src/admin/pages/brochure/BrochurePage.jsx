import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['brochureTitle', 'shortDescription', 'buttonText'];

export default function BrochurePage() {
  return (
    <AdminListView
      api={adminApi.brochure}
      entityName="brochure"
      entityLabel="Brochure"
      fields={FIELDS}
    />
  );
}
