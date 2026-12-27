import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'eventName', label: 'Event Name' },
  { name: 'cardTitle', label: 'Card Title' },
  { name: 'eventType', label: 'Event Type' },
  { name: 'startDate', label: 'Start Date' },
  { name: 'endDate', label: 'End Date' },
  { name: 'venue', label: 'Venue' },
  { name: 'venueAddress', label: 'Venue Address' },
  { name: 'shortDescription', label: 'Short Description', type: 'textarea', rows: 3 },
  {
    name: 'poster',
    label: 'Poster',
    type: 'image',
    altField: 'posterAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'posterAlt', label: 'Image Alt Text' },
  { name: 'featuredEvent', label: 'Featured Event', type: 'checkbox' },
  { name: 'slug', label: 'Slug' },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function EventFormPage() {
  return (
    <EntityFormPage
      api={adminApi.events}
      entityLabel="Event"
      fields={FIELDS}
      redirectPath="/admin/events"
    />
  );
}
