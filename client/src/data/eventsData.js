export const CALENDAR_CONFIG = {
  calendarHeading: 'Event Calendar',
  shortInstruction: 'Hover or select a highlighted date to inspect the planned BDWA event.',
  startingView: 'Month',
  startingFilter: 'All',
  showCalendar: true,
};

export const EVENTS_LIST = [
  {
    id: 'balangir-district-wushu-championship',
    visible: true,
    displayOrder: 1,
    slug: 'balangir-district-wushu-championship',
    eventName: 'Balangir District Annual Wushu Championship',
    cardTitle: 'District Wushu Championship',
    eventType: 'CHAMPIONSHIP',
    startDate: '2026-12-20',
    endDate: '2026-12-21',
    venue: 'Balangir Indoor Hall',
    venueAddress: 'Saraswati Nagar / Balangir Indoor Hall [Sample Venue]',
    shortDescription:
      'A showcase of skill, discipline and competitive spirit among Wushu athletes.',
    aboutEvent: [
      {
        id: 'para-1',
        text: 'Organised by the Balangir District Wushu Association (B.D.W.A.), this flagship district championship brings together athletes from affiliated dojos across Balangir to compete in official Taolu and Sanda divisions.',
      },
      {
        id: 'para-2',
        text: 'Its primary objective is to promote disciplined martial arts sportsmanship, evaluate grassroots talent across sub-junior, junior, and senior age groups, and prepare district representatives for state-level Wushu championships.',
      },
    ],
    poster: '/assets/images/achievements/award-ceremony-2.jpg',
    featuredEvent: true,
    highlights: [
      {
        icon: 'sports_martial_arts',
        title: 'Taolu & Sanda Divisions',
        description:
          'Official barehand, weapon routine, and full-contact Lei Tai bouts conducted under standard Wushu rules.',
      },
      {
        icon: 'emoji_events',
        title: 'District Selection Pathway',
        description:
          'Top performers receive official merit certificates and consideration for upcoming state-level Wushu camps.',
      },
      {
        icon: 'diversity_3',
        title: 'Inter-Dojo Participation',
        description:
          'Open to athletes from B.D.W.A.-affiliated training centres across Balangir district with certified refereeing.',
      },
    ],
    subEvents: [
      {
        id: 'sub-taolu',
        name: 'Taolu Routines Competition',
        dateLabel: '[Sample Date: Dec 20, 2026] · Day 1 Morning',
        schedule: 'Mat A · 09:00 AM – 01:00 PM',
        description:
          'Barehand (Changquan, Nanquan) and weapon routines (Jian, Dao, Gunshu) judged on technique, power, and choreography.',
        photo: '/assets/images/wushu/taolu-showcase.webp',
      },
      {
        id: 'sub-sanda',
        name: 'Sanda Free-Fighting Bouts',
        dateLabel: '[Sample Date: Dec 20, 2026] · Day 1 Afternoon',
        schedule: 'Lei Tai Platform · 02:00 PM – 06:00 PM',
        description:
          'Full-contact combat rounds across official weight classes with mandatory headgear, chest guard, and gloves.',
        photo: '/assets/images/wushu/sanda-showcase.jpg',
      },
      {
        id: 'sub-subjunior',
        name: 'Sub-Junior & Medal Ceremony',
        dateLabel: '[Sample Date: Dec 21, 2026] · Day 2',
        schedule: 'Main Hall · 09:30 AM – 04:00 PM',
        description:
          'Foundational stance and routine evaluations for young athletes followed by district medal presentation.',
        photo: '/assets/images/wushu/wushu-journey.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/images/achievements/award-ceremony-2.jpg',
        alt: 'District Championship Arena',
        caption: 'District Championship Arena & Mat Setup',
      },
      {
        src: '/assets/images/wushu/taolu-showcase.webp',
        alt: 'Taolu Form Competition',
        caption: 'Taolu Form & Weapon Routine Competition',
      },
      {
        src: '/assets/images/wushu/sanda-showcase.jpg',
        alt: 'Sanda Free-Fighting Bouts',
        caption: 'Sanda Lei Tai Free-Fighting Bouts',
      },
      {
        src: '/assets/images/achievements/award-ceremony-1.jpg',
        alt: 'District Medal Ceremony',
        caption: 'District Medal Presentation Ceremony',
      },
    ],
    relatedSlugs: ['taolu-competition', 'wushu-training-camp'],
  },
  {
    id: 'taolu-competition',
    visible: true,
    displayOrder: 2,
    slug: 'taolu-competition',
    eventName: 'Taolu Competition',
    cardTitle: 'Taolu Competition',
    eventType: 'COMPETITION',
    startDate: '2027-01-10',
    endDate: '2027-01-10',
    venue: 'Saraswati Nagar, Balangir',
    venueAddress: 'BDWA Central Training Hall, Saraswati Nagar, Balangir',
    shortDescription:
      'Witness precision, technique and artistic expression through Taolu performances.',
    aboutEvent: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] Dedicated district Taolu showcase and technical seminar covering Changquan, Nanquan, Jian, Dao, and Gunshu routines.',
      },
    ],
    poster: '/assets/images/wushu/taolu-showcase.webp',
    featuredEvent: true,
    highlights: [
      {
        icon: 'sports_martial_arts',
        title: 'Barehand & Weapon Forms',
        description: 'Evaluations across traditional and modern sport Wushu Taolu divisions.',
      },
    ],
    subEvents: [
      {
        id: 'sub-taolu-seminar',
        name: 'Jian & Dao Weaponry Evaluation',
        dateLabel: '[Sample Date: Jan 10, 2027]',
        schedule: 'Main Hall · 10:00 AM – 03:00 PM',
        description: 'Focused technical evaluation for junior and senior Taolu athletes.',
        photo: '/assets/images/wushu/taolu-showcase.webp',
      },
    ],
    gallery: [
      {
        src: '/assets/images/wushu/taolu-showcase.webp',
        alt: 'Taolu routine performance',
        caption: 'Taolu Technical Showcase',
      },
    ],
    relatedSlugs: ['balangir-district-wushu-championship', 'sanda-championship'],
  },
  {
    id: 'sanda-championship',
    visible: true,
    displayOrder: 3,
    slug: 'sanda-championship',
    eventName: 'Sanda Championship',
    cardTitle: 'Sanda Championship',
    eventType: 'SANDA',
    startDate: '2027-02-06',
    endDate: '2027-02-06',
    venue: 'District Training Centre',
    venueAddress: 'Balangir District Training Centre [Sample Venue]',
    shortDescription: 'Explore the competitive spirit and combat skills of Sanda athletes.',
    aboutEvent: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] Weight-categorised Sanda combat championship designed to evaluate striking precision, defensive timing, and takedown technique under certified refereeing.',
      },
    ],
    poster: '/assets/images/wushu/sanda-showcase.jpg',
    featuredEvent: true,
    highlights: [
      {
        icon: 'shield',
        title: 'Full Protective Gear Compliance',
        description: 'Standard headgear, chest guard, mouthguard, and regulation gloves required.',
      },
    ],
    subEvents: [],
    gallery: [
      {
        src: '/assets/images/wushu/sanda-showcase.jpg',
        alt: 'Sanda combat bout',
        caption: 'Sanda Lei Tai Bout',
      },
    ],
    relatedSlugs: ['balangir-district-wushu-championship', 'wushu-training-camp'],
  },
  {
    id: 'wushu-training-camp',
    visible: true,
    displayOrder: 4,
    slug: 'wushu-training-camp',
    eventName: 'Wushu Training Camp',
    cardTitle: 'Wushu Training Camp',
    eventType: 'TRAINING',
    startDate: '2026-12-05',
    endDate: '2026-12-14',
    venue: 'Saraswati Nagar Main Dojo',
    venueAddress: 'PF38+9GP, Saraswati Nagar, Balangir, Odisha 767002',
    shortDescription:
      'Dedicated training sessions focused on improving athletic skills and techniques.',
    aboutEvent: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] Ten-day intensive Taolu form refinement and Sanda sparring preparation camp at Saraswati Nagar Main Dojo.',
      },
    ],
    poster: '/assets/images/dojos/bdwa-outdoor-training.webp',
    featuredEvent: true,
    highlights: [
      {
        icon: 'fitness_center',
        title: 'Conditioning & Technical Refinement',
        description: 'Daily morning and evening sessions led by district coaching staff.',
      },
    ],
    subEvents: [
      {
        id: 'sub-camp-morning',
        name: 'Morning Stance & Flexibility Drills',
        dateLabel: '[Sample: Dec 5–14, 2026]',
        schedule: '06:00 AM – 08:00 AM',
        description: 'Core conditioning, balance drills, and Taolu transition work.',
        photo: '/assets/images/dojos/bdwa-outdoor-training.webp',
      },
      {
        id: 'sub-camp-evening',
        name: 'Evening Sanda Pad & Sparring Work',
        dateLabel: '[Sample: Dec 5–14, 2026]',
        schedule: '05:00 PM – 07:00 PM',
        description: 'Controlled sparring combinations and takedown defence.',
        photo: '/assets/images/wushu/sanda-bout.jpg',
      },
    ],
    gallery: [
      {
        src: '/assets/images/dojos/bdwa-outdoor-training.webp',
        alt: 'Training camp conditioning',
        caption: 'Winter Conditioning Camp Session',
      },
    ],
    relatedSlugs: ['balangir-district-wushu-championship', 'taolu-competition'],
  },
  {
    id: 'annual-association-event',
    visible: true,
    displayOrder: 5,
    slug: 'annual-association-event',
    eventName: 'Annual Association Event',
    cardTitle: 'Annual Association Event',
    eventType: 'ASSOCIATION',
    startDate: '2026-08-29',
    endDate: '2026-08-29',
    venue: 'Balangir',
    venueAddress: 'Balangir, Odisha',
    shortDescription: 'Discover activities and memorable moments from the Wushu community.',
    aboutEvent: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] Annual National Sports Day gathering uniting athletes, coaches, and parents across Balangir.',
      },
    ],
    poster: '/assets/images/wushu/sanda-bout.jpg',
    featuredEvent: false,
    highlights: [],
    subEvents: [],
    gallery: [],
    relatedSlugs: ['summer-grassroots-camp'],
  },
  {
    id: 'summer-grassroots-camp',
    visible: true,
    displayOrder: 6,
    slug: 'summer-grassroots-camp',
    eventName: 'Summer Grassroots Camp',
    cardTitle: 'Summer Grassroots Camp',
    eventType: 'TRAINING',
    startDate: '2026-05-14',
    endDate: '2026-05-28',
    venue: 'Balangir',
    venueAddress: 'Balangir, Odisha',
    shortDescription:
      'Two-week foundational flexibility, stance, and basic Taolu camp for school students.',
    aboutEvent: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] Foundational summer conditioning and introductory Wushu camp for school-age youth.',
      },
    ],
    poster: '/assets/images/wushu/wushu-journey.jpg',
    featuredEvent: false,
    highlights: [],
    subEvents: [],
    gallery: [],
    relatedSlugs: ['inter-dojo-invitational-cup'],
  },
  {
    id: 'inter-dojo-invitational-cup',
    visible: true,
    displayOrder: 7,
    slug: 'inter-dojo-invitational-cup',
    eventName: 'Inter-Dojo Invitational Cup',
    cardTitle: 'Inter-Dojo Invitational Cup',
    eventType: 'CHAMPIONSHIP',
    startDate: '2026-02-18',
    endDate: '2026-02-18',
    venue: 'Balangir',
    venueAddress: 'Balangir, Odisha',
    shortDescription:
      'Friendly district-level competition uniting local dojos across Taolu and Sanda.',
    aboutEvent: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] Inter-dojo invitational event offering young Balangir athletes competitive stage experience.',
      },
    ],
    poster: '/assets/images/achievements/award-ceremony-1.jpg',
    featuredEvent: false,
    highlights: [],
    subEvents: [],
    gallery: [],
    relatedSlugs: ['annual-association-event'],
  },
];
