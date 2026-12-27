import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'athleteName', label: 'Athlete Name' },
  { name: 'achievementTitle', label: 'Achievement Title' },
  { name: 'competitionName', label: 'Competition Name' },
  { name: 'competitionLocation', label: 'Competition Location' },
  { name: 'wushuEvent', label: 'Wushu Event' },
  {
    name: 'level',
    label: 'Level',
    type: 'select',
    options: ['state', 'national', 'international', 'district'],
  },
  { name: 'ageGroup', label: 'Age Group' },
  { name: 'medal', label: 'Medal', type: 'select', options: ['Gold', 'Silver', 'Bronze'] },
  { name: 'date', label: 'Date' },
  { name: 'year', label: 'Year' },
  { name: 'shortDescription', label: 'Short Description', type: 'textarea', rows: 3 },
  { name: 'fullAchievementStory', label: 'Full Achievement Story', type: 'textarea', rows: 4 },
  {
    name: 'photo',
    label: 'Photo',
    type: 'image',
    altField: 'photoAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'photoAlt', label: 'Image Alt Text' },
  { name: 'featured', label: 'Featured', type: 'checkbox' },
  { name: 'displayOrder', label: 'Display Order', inputType: 'number' },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function AchievementFormPage() {
  return (
    <EntityFormPage
      api={adminApi.achievements}
      entityLabel="Achievement"
      fields={FIELDS}
      redirectPath="/admin/achievements"
    />
  );
}
