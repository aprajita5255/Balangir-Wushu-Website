import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'question', label: 'Question' },
  { name: 'answer', label: 'Answer', type: 'textarea', rows: 4 },
  { name: 'category', label: 'Category' },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
  { name: 'featured', label: 'Featured', type: 'checkbox' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function FAQFormPage() {
  return (
    <EntityFormPage
      api={adminApi.faqs}
      entityLabel="FAQ"
      fields={FIELDS}
      redirectPath="/admin/faqs"
    />
  );
}
