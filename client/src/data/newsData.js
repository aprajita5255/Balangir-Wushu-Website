export const NEWS_CATEGORIES = [
  { key: 'all', label: 'ALL NEWS' },
  { key: 'association', label: 'ASSOCIATION UPDATES' },
  { key: 'events', label: 'EVENTS' },
  { key: 'championships', label: 'CHAMPIONSHIPS' },
];

export const NEWS_OTHER_CATEGORIES = [
  { key: 'achievements', label: 'ACHIEVEMENTS' },
  { key: 'training', label: 'TRAINING' },
];

export const ANNOUNCEMENTS_NOTICES = [
  {
    id: 'notice-1',
    visible: true,
    displayOrder: 1,
    noticeTitle: '[Sample Placeholder] District Wushu Trial & Championship Circular',
    noticeDetails:
      'Affiliated Balangir dojos are requested to review division eligibility guidelines ahead of the December district evaluation.',
    dateIssued: '2026-12-01',
    lastDate: '2026-12-18',
    noticeType: 'Trial',
    importance: 'Important',
    websiteStatus: 'Published',
    buttonText: 'Read Notice',
    buttonLink: '/news/balangir-contingent-state-trials',
  },
  {
    id: 'notice-2',
    visible: true,
    displayOrder: 2,
    noticeTitle: '[Sample Placeholder] Winter Conditioning & Taolu Form Camp Schedule',
    noticeDetails:
      'Morning and evening sessions active at BDWA Central Training Hall, Saraswati Nagar.',
    dateIssued: '2026-12-05',
    lastDate: '2026-12-14',
    noticeType: 'General',
    importance: 'Normal',
    websiteStatus: 'Published',
    buttonText: 'View Event',
    buttonLink: '/events/wushu-training-camp',
  },
];

export const NEWS_ARTICLES = [
  {
    id: 'balangir-contingent-state-trials',
    visible: true,
    displayOrder: 1,
    slug: 'balangir-contingent-state-trials',
    headline: 'Balangir District Wushu Contingent Prepares for State-Level Taolu & Sanda Trials',
    shortSummary:
      'Under the supervision of General Secretary Yudhisthir Gurhandi and district coaching staff, junior and senior athletes across Balangir completed intensive routine and sparring evaluations ahead of the Odisha State Wushu Championship.',
    fullArticle: [
      {
        id: 'para-1',
        text: 'Athletes from affiliated training centres across Balangir district gathered this week for final technical assessments ahead of the Odisha State Wushu Championship. Supervised by Balangir District Wushu Association General Secretary Yudhisthir Gurhandi and senior technical officials, the camp evaluated both choreographed Taolu routines and Sanda combat bouts.',
      },
      {
        id: 'para-2',
        text: 'In the Taolu division, participants demonstrated Changquan, Nanquan, and traditional weapon forms including Jian (straight sword) and Gunshu (staff), with scoring emphasis on stance stability, balance, and rhythmic execution. Meanwhile, Sanda athletes completed weight-category sparring rounds focusing on clean striking combinations and takedown control.',
      },
      {
        id: 'para-3',
        text: '[Sample Placeholder Update] Final squad lists and travel schedules for the selected sub-junior, junior, and senior representatives will be circulated to respective dojo coaches following verification with the Wushu Association of Odisha.',
      },
    ],
    highlightedQuote:
      'Consistent stance fundamentals and disciplined preparation across every Balangir dojo remain the foundation of our district squad.',
    mainPhoto: '/assets/images/wushu/taolu-showcase.webp',
    mainPhotoCaption:
      'Balangir district Taolu athletes performing synchronized routines during pre-state technical evaluations.',
    supportingMedia: [
      {
        src: '/assets/images/wushu/sanda-showcase.jpg',
        alt: 'Sanda sparring evaluation',
        caption: 'Sanda protective-gear sparring drills during the district camp.',
      },
      {
        src: '/assets/images/wushu/wushu-journey.jpg',
        alt: 'Youth Wushu athletes warming up',
        caption: 'Junior and sub-junior athletes completing stance conditioning.',
      },
    ],
    date: '2026-11-18',
    category: 'championships',
    categoryLabel: 'CHAMPIONSHIPS',
    authorSource: 'Balangir District Wushu Association · Official District Dispatch',
    featuredStory: true,
    placement: 'lead',
    relatedSlugs: ['sanda-conditioning-camp-concludes', 'annual-district-championship-schedule'],
  },
  {
    id: 'sanda-conditioning-camp-concludes',
    visible: true,
    displayOrder: 2,
    slug: 'sanda-conditioning-camp-concludes',
    headline: 'Special Sanda Free-Fighting Conditioning Camp Concludes',
    shortSummary:
      'District Sanda competitors completed focused pad drills, footwork routines, and structured protective-gear sparring rounds.',
    fullArticle: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] The Balangir District Wushu Association concluded a focused Sanda conditioning camp bringing together junior and senior free-fighting athletes.',
      },
      {
        id: 'para-2',
        text: 'Training sessions emphasised guard discipline, clean punch-kick combinations, safe takedown mechanics, and ring awareness under supervision of technical officials.',
      },
    ],
    mainPhoto: '/assets/images/wushu/sanda-bout.jpg',
    mainPhotoCaption: 'Sanda sparring and conditioning drills at Saraswati Nagar.',
    supportingMedia: [],
    date: '2026-10-24',
    category: 'training',
    categoryLabel: 'TRAINING',
    authorSource: 'BDWA Technical Desk [Sample]',
    featuredStory: true,
    placement: 'briefing',
    relatedSlugs: ['balangir-contingent-state-trials', 'weaponry-workshop-jian-dao'],
  },
  {
    id: 'sub-junior-junior-selection-circular',
    visible: true,
    displayOrder: 3,
    slug: 'sub-junior-junior-selection-circular',
    headline: 'Sub-Junior & Junior District Selection Circular Issued',
    shortSummary:
      'Updated age-group guidelines and dojo verification schedules circulated to affiliated centres across Balangir district.',
    fullArticle: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] The Balangir District Wushu Association issued an informational circular outlining age-group divisions (Sub-Junior, Junior, and Senior) for upcoming district evaluations.',
      },
      {
        id: 'para-2',
        text: 'Affiliated dojos are requested to confirm participant eligibility and protective gear readiness ahead of scheduled evaluation dates.',
      },
    ],
    mainPhoto: '/assets/images/wushu/wushu-journey.jpg',
    mainPhotoCaption: 'Youth Wushu athletes during district warm-up drills.',
    supportingMedia: [],
    date: '2026-10-12',
    category: 'association',
    categoryLabel: 'ASSOCIATION UPDATES',
    authorSource: 'BDWA Office [Sample]',
    featuredStory: true,
    placement: 'briefing',
    relatedSlugs: ['balangir-contingent-state-trials', 'executive-committee-dojo-standards'],
  },
  {
    id: 'balangir-athletes-inter-district-podium',
    visible: true,
    displayOrder: 4,
    slug: 'balangir-athletes-inter-district-podium',
    headline: 'Balangir Athletes Earn Podium Finishes at Inter-District Meet',
    shortSummary:
      '[Sample Placeholder] District representatives earned podium recognition across Taolu barehand and Sanda weight brackets.',
    fullArticle: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] Balangir district athletes delivered disciplined performances across both Taolu and Sanda categories at the regional inter-district meet.',
      },
      {
        id: 'para-2',
        text: 'Verified athlete-by-athlete medal statistics are maintained on the Achievements page once officially ratified.',
      },
    ],
    mainPhoto: '/assets/images/achievements/award-ceremony-1.jpg',
    mainPhotoCaption: 'Podium medalists honoured during the championship presentation.',
    supportingMedia: [],
    date: '2026-09-29',
    category: 'achievements',
    categoryLabel: 'ACHIEVEMENTS',
    authorSource: 'BDWA Media Desk [Sample]',
    featuredStory: true,
    placement: 'briefing',
    relatedSlugs: ['balangir-contingent-state-trials', 'national-sports-day-demonstration'],
  },
  {
    id: 'annual-district-championship-schedule',
    visible: true,
    displayOrder: 5,
    slug: 'annual-district-championship-schedule',
    headline: 'Annual District Wushu Championship Schedule Announced',
    shortSummary:
      '[Sample Placeholder] Schedule overview announced for Taolu and Sanda divisions across affiliated Balangir dojos.',
    fullArticle: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] The Annual Balangir District Wushu Championship brings together athletes from town and block-level training centres for two days of Taolu routines and Sanda Lei Tai bouts.',
      },
      {
        id: 'para-2',
        text: 'See the Events page and Event Calendar for division schedules and venue details.',
      },
    ],
    mainPhoto: '/assets/images/achievements/award-ceremony-2.jpg',
    mainPhotoCaption: 'District Wushu Championship arena and presentation stage.',
    supportingMedia: [],
    date: '2026-11-05',
    category: 'events',
    categoryLabel: 'EVENTS',
    authorSource: 'BDWA Competition Desk [Sample]',
    featuredStory: false,
    placement: 'feed',
    relatedSlugs: ['balangir-contingent-state-trials', 'sanda-conditioning-camp-concludes'],
  },
  {
    id: 'weaponry-workshop-jian-dao',
    visible: true,
    displayOrder: 6,
    slug: 'weaponry-workshop-jian-dao',
    headline: 'Technical Workshop on Jian & Dao Weaponry Forms',
    shortSummary:
      'Coaches and senior athletes reviewed stance precision and traditional weapon handling techniques in Saraswati Nagar.',
    fullArticle: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] Senior athletes and dojo instructors participated in a focused technical session reviewing Jian (straight sword) and Dao (broadsword) mechanics, footwork transitions, and scoring fundamentals.',
      },
    ],
    mainPhoto: '/assets/images/wushu/taolu-showcase.webp',
    mainPhotoCaption: 'Traditional weaponry routine technical review.',
    supportingMedia: [],
    date: '2026-10-18',
    category: 'training',
    categoryLabel: 'TRAINING',
    authorSource: 'BDWA Coaching Committee [Sample]',
    featuredStory: false,
    placement: 'feed',
    relatedSlugs: ['sanda-conditioning-camp-concludes', 'morning-grassroots-conditioning'],
  },
  {
    id: 'executive-committee-dojo-standards',
    visible: true,
    displayOrder: 7,
    slug: 'executive-committee-dojo-standards',
    headline: 'BDWA Executive Committee Reviews District Dojo Standards',
    shortSummary:
      'Safety mats, protective gear compliance, and coaching schedules reviewed for the upcoming season.',
    fullArticle: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] Office bearers reviewed mat safety, Sanda protective equipment standards, and training schedule alignment across Balangir district centres.',
      },
    ],
    mainPhoto: '/assets/images/association/bdwa-association-banner.webp',
    mainPhotoCaption: 'BDWA headquarters training hall in Saraswati Nagar.',
    supportingMedia: [],
    date: '2026-09-15',
    category: 'association',
    categoryLabel: 'ASSOCIATION UPDATES',
    authorSource: 'BDWA Executive Committee [Sample]',
    featuredStory: false,
    placement: 'archive',
    relatedSlugs: ['sub-junior-junior-selection-circular'],
  },
  {
    id: 'national-sports-day-demonstration',
    visible: true,
    displayOrder: 8,
    slug: 'national-sports-day-demonstration',
    headline: 'National Sports Day Wushu Demonstration Held in Balangir',
    shortSummary:
      'Junior athletes showcased barehand Taolu and self-defence drills before local sports enthusiasts.',
    fullArticle: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] Local athletes presented synchronized Taolu forms and introductory Wushu demonstrations to mark National Sports Day in Balangir.',
      },
    ],
    mainPhoto: '/assets/images/wushu/wushu-journey.jpg',
    mainPhotoCaption: 'National Sports Day Wushu demonstration.',
    supportingMedia: [],
    date: '2026-08-29',
    category: 'achievements',
    categoryLabel: 'ACHIEVEMENTS',
    authorSource: 'BDWA Media Desk [Sample]',
    featuredStory: false,
    placement: 'archive',
    relatedSlugs: ['balangir-athletes-inter-district-podium'],
  },
  {
    id: 'morning-grassroots-conditioning',
    visible: true,
    displayOrder: 9,
    slug: 'morning-grassroots-conditioning',
    headline: 'Morning Grassroots Conditioning Batches Open for Beginners',
    shortSummary:
      'New foundational batches welcomed school-age students across Balangir training centres.',
    fullArticle: [
      {
        id: 'para-1',
        text: '[Sample Placeholder] Beginners across Balangir joined morning conditioning and foundational stance classes designed to build flexibility, coordination, and athletic discipline.',
      },
    ],
    mainPhoto: '/assets/images/dojos/bdwa-outdoor-training.webp',
    mainPhotoCaption: 'Morning outdoor conditioning drills.',
    supportingMedia: [],
    date: '2026-07-10',
    category: 'training',
    categoryLabel: 'TRAINING',
    authorSource: 'BDWA Training Centres [Sample]',
    featuredStory: false,
    placement: 'archive',
    relatedSlugs: ['weaponry-workshop-jian-dao'],
  },
];
