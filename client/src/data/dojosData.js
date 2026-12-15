export const TOWN_LOCALITIES = [
  'Saraswati Nagar',
  'Tikrapara',
  'Rugudipada',
  'Gandhi Nagar Para',
  'Sudpara',
  'Talpalipara',
  'Clubpara',
  'Patna Chowk',
  'Palace Line',
  'Ramji Pada',
  'Hatisalpara',
  'Brahmanpara',
  'Rajibnagar',
];

export const DISTRICT_CENTRES = [
  'Patnagarh',
  'Titilagarh',
  'Kantabanji',
  'Loisinga',
  'Saintala',
  'Belpara',
  'Deogaon',
  'Puintala',
  'Agalpur',
  'Tureikela',
  'Muribahal',
  'Bangomunda',
  'Khaprakhol',
  'Gudvela',
];

export const DOJOS_LIST = [
  {
    id: 'bdwa-central-training-hall',
    slug: 'bdwa-central-training-hall',
    visible: true,
    displayOrder: 1,
    name: 'BDWA Central Training Hall',
    centreType: 'HEADQUARTERS DOJO',
    areaAddress: 'Saraswati Nagar, Balangir',
    locationFilter: 'Saraswati Nagar',
    trainingSummary: 'Taolu & Sanda (Morning & Evening)',
    shortDescription:
      'District headquarters offering beginner fundamentals, junior conditioning, and state-level squad preparation.',
    photo: '/assets/images/association/bdwa-association-banner.webp',
  },
  {
    id: 'balangir-town-wushu-centre',
    slug: 'balangir-town-wushu-centre',
    visible: true,
    displayOrder: 2,
    name: 'Balangir Town Wushu Centre [Sample]',
    centreType: 'AFFILIATED DOJO',
    areaAddress: 'Tikrapara, Balangir',
    locationFilter: 'Tikrapara',
    trainingSummary: 'Taolu & Conditioning (Morning)',
    shortDescription:
      'Morning outdoor conditioning, flexibility drills, and basic Taolu forms for school and college athletes.',
    photo: '/assets/images/dojos/bdwa-outdoor-training.webp',
  },
  {
    id: 'district-sanda-combat-unit',
    slug: 'district-sanda-combat-unit',
    visible: true,
    displayOrder: 3,
    name: 'District Sanda Combat Unit [Sample]',
    centreType: 'SANDA UNIT',
    areaAddress: 'Rugudipada, Balangir',
    locationFilter: 'Rugudipada',
    trainingSummary: 'Sanda Free-Fighting (Evening)',
    shortDescription:
      'Focused pad work, takedown defence, and structured Sanda sparring for junior and senior competitors.',
    photo: '/assets/images/wushu/sanda-bout.jpg',
  },
  {
    id: 'patnagarh-wushu-academy',
    slug: 'patnagarh-wushu-academy',
    visible: true,
    displayOrder: 4,
    name: 'Patnagarh Wushu Academy [Sample]',
    centreType: 'DISTRICT CENTRE',
    areaAddress: 'Patnagarh, Balangir District',
    locationFilter: 'Patnagarh',
    trainingSummary: 'Taolu Fundamentals (Evening)',
    shortDescription:
      'Evening grassroots training hub serving Patnagarh youth with foundational stances and Taolu routines.',
    photo: '/assets/images/wushu/taolu-showcase.webp',
  },
  {
    id: 'titilagarh-youth-wushu-club',
    slug: 'titilagarh-youth-wushu-club',
    visible: true,
    displayOrder: 5,
    name: 'Titilagarh Youth Wushu Club [Sample]',
    centreType: 'YOUTH UNIT',
    areaAddress: 'Titilagarh, Balangir District',
    locationFilter: 'Titilagarh',
    trainingSummary: 'Sub-Junior & Junior Training',
    shortDescription:
      'Sub-junior and junior Wushu fitness, discipline, and district championship selection preparation.',
    photo: '/assets/images/wushu/wushu-journey.jpg',
  },
];

export const DEFAULT_DOJO_EXTRAS = {
  'bdwa-central-training-hall': {
    fullAddress: 'PF38+9GP, Saraswati Nagar, Balangir, Odisha 767002, India',
    mapLink: 'https://www.google.com/maps/dir/?api=1&destination=20.703463,83.466328',
    disciplinesOffered: 'Both (Taolu & Sanda)',
    trainingDays: '[Sample Placeholder: Monday to Saturday]',
    morningSession: '[Sample Schedule: 6:00 AM – 8:00 AM · Flexibility, Stances & Taolu]',
    eveningSession: '[Sample Schedule: 5:00 PM – 7:00 PM · Sanda & Conditioning]',
    facilities:
      '[Sample Placeholder: Competition-grade training mats, Sanda heavy bags, basic weaponry practice area]',
    contactInfo: '[Sample Placeholder: Contact BDWA Office for trial session timings]',
    gallery: [
      {
        type: 'Photograph',
        src: '/assets/images/dojos/bdwa-outdoor-training.webp',
        caption: 'Morning conditioning session',
      },
      {
        type: 'Photograph',
        src: '/assets/images/wushu/sanda-bout.jpg',
        caption: 'Sanda mat training',
      },
      {
        type: 'Photograph',
        src: '/assets/images/wushu/taolu-showcase.webp',
        caption: 'Taolu routines practice',
      },
    ],
    testimonials: [
      {
        id: 'testimonial-1',
        name: '[Sample Trainee]',
        role: 'Trainee',
        quote:
          '[Sample Placeholder: Consistent coaching in stances, discipline, and district championship preparation.]',
      },
    ],
  },
};
