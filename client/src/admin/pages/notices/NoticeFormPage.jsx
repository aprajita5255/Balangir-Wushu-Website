import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'noticeTitle', label: 'Notice Title' },
  { name: 'noticeDetails', label: 'Notice Details', type: 'textarea', rows: 4 },
  { name: 'dateIssued', label: 'Date Issued' },
  { name: 'lastDate', label: 'Last Date' },
  { name: 'noticeType', label: 'Notice Type' },
  { name: 'importance', label: 'Importance', type: 'select', options: ['Important', 'Normal'] },
  { name: 'websiteStatus', label: 'Website Status' },
  { name: 'buttonText', label: 'Button Text' },
  { name: 'buttonLink', label: 'Button Link' },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function NoticeFormPage() {
  return (
    <EntityFormPage
      api={adminApi.notices}
      entityLabel="Notice"
      fields={FIELDS}
      redirectPath="/admin/notices"
    />
  );
}
