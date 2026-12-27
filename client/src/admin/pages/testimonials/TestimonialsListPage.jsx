import { AdminListView } from '../../components/common/AdminListView.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = ['name', 'role', 'category', 'displayOrder'];

export default function TestimonialsListPage() {
  return (
    <AdminListView
      api={adminApi.testimonials}
      entityName="testimonials"
      entityLabel="Testimonial"
      fields={FIELDS}
    />
  );
}
