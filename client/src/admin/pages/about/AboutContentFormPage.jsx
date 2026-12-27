import { EntityFormPage } from '../../components/common/EntityFormPage.jsx';
import { adminApi } from '../../services/adminApi.js';

const FIELDS = [
  { name: 'heading', label: 'Heading' },
  { name: 'associationPreviewHeading', label: 'Association Preview Heading' },
  {
    name: 'associationPreviewIntro',
    label: 'Association Preview Intro',
    type: 'textarea',
    rows: 3,
  },
  {
    name: 'associationPreviewPhoto',
    label: 'Association Preview Photo',
    type: 'image',
    altField: 'associationPreviewPhotoAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'associationPreviewPhotoAlt', label: 'Image Alt Text' },
  { name: 'wushuPreviewHeading', label: 'Wushu Preview Heading' },
  { name: 'wushuPreviewIntro', label: 'Wushu Preview Intro', type: 'textarea', rows: 3 },
  {
    name: 'wushuPreviewPhoto',
    label: 'Wushu Preview Photo',
    type: 'image',
    altField: 'wushuPreviewPhotoAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'wushuPreviewPhotoAlt', label: 'Image Alt Text' },
  { name: 'wushuIntro1', label: 'Wushu Intro 1', type: 'textarea', rows: 3 },
  { name: 'wushuIntro2', label: 'Wushu Intro 2', type: 'textarea', rows: 3 },
  {
    name: 'taoluImage',
    label: 'Taolu Image',
    type: 'image',
    altField: 'taoluImageAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'taoluImageAlt', label: 'Image Alt Text' },
  {
    name: 'sandaImage',
    label: 'Sanda Image',
    type: 'image',
    altField: 'sandaImageAlt',
    publicIdField: 'cloudinaryPublicId',
  },
  { name: 'sandaImageAlt', label: 'Image Alt Text' },
  { name: 'associationHeading', label: 'Association Heading' },
  { name: 'associationIntro1', label: 'Association Intro 1', type: 'textarea', rows: 3 },
  { name: 'associationIntro2', label: 'Association Intro 2', type: 'textarea', rows: 3 },
  { name: 'isVisible', label: 'Visible', type: 'checkbox' },
];

export default function AboutContentFormPage() {
  return (
    <EntityFormPage
      api={adminApi.about}
      entityLabel="About Content"
      fields={FIELDS}
      redirectPath="/admin/about"
    />
  );
}
