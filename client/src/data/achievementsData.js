export const ACHIEVEMENTS_LIST = [
  {
    id: 'ach-1',
    level: 'state',
    ageGroup: 'Junior',
    medal: 'Gold',
    date: '2025-11-12',
    year: '2025',
    athleteName: '[Sample Athlete — Taolu]',
    achievementTitle: '[Sample] State Gold Medal · Junior Changquan',
    competitionName: 'Odisha State Wushu Championship [Sample]',
    competitionLocation: 'Cuttack / Bhubaneswar, Odisha [Sample]',
    wushuEvent: 'Taolu',
    shortDescription:
      '[Sample Placeholder] First-place routine performance representing Balangir District in Junior Changquan and Straight Sword.',
    fullAchievementStory:
      '[Sample Placeholder] Representing Balangir District after qualifying at district selection trials, the athlete delivered a clean Changquan and Jian routine across all mandatory difficulty elements.',
    photo: '/assets/images/wushu/taolu-showcase.webp',
    featured: true,
  },
  {
    id: 'ach-2',
    level: 'state',
    ageGroup: 'Senior',
    medal: 'Silver',
    date: '2025-09-20',
    year: '2025',
    athleteName: '[Sample Athlete — Sanda]',
    achievementTitle: '[Sample] State Silver Medal · Senior Sanda',
    competitionName: 'Odisha State Senior Wushu Meet [Sample]',
    competitionLocation: 'Odisha [Sample]',
    wushuEvent: 'Sanda',
    shortDescription:
      '[Sample Placeholder] Strong podium finish in the Senior Sanda Lei Tai weight division representing Balangir.',
    fullAchievementStory:
      '[Sample Placeholder] Advanced through three elimination rounds in the Senior Sanda Lei Tai bracket with disciplined defensive boxing and takedowns.',
    photo: '/assets/images/wushu/sanda-showcase.jpg',
    featured: true,
  },
  {
    id: 'ach-3',
    level: 'national',
    ageGroup: 'Junior',
    medal: 'Bronze',
    date: '2025-05-14',
    year: '2025',
    athleteName: '[Sample Athlete — National Taolu]',
    achievementTitle: '[Sample] National Bronze Medal · Nanquan',
    competitionName: 'Junior National Wushu Championship [Sample]',
    competitionLocation: 'India [Sample]',
    wushuEvent: 'Taolu',
    shortDescription:
      '[Sample Placeholder] Secured national podium recognition in Junior Nanquan as part of the Odisha state contingent.',
    fullAchievementStory:
      '[Sample Placeholder] Selected into the Odisha state squad after district and state-level podium finishes, earning national bronze in Junior Nanquan.',
    photo: '/assets/images/achievements/award-ceremony-1.jpg',
    featured: true,
  },
  {
    id: 'ach-4',
    level: 'national',
    ageGroup: 'Super Junior',
    medal: 'Bronze',
    date: '2024-12-08',
    year: '2024',
    athleteName: '[Sample Athlete — Sub-Junior]',
    achievementTitle: '[Sample] National Finalist · Weapon Routine',
    competitionName: 'Sub-Junior National Wushu Championship [Sample]',
    competitionLocation: 'India [Sample]',
    wushuEvent: 'Taolu',
    shortDescription:
      '[Sample Placeholder] Top-five national finish in Gunshu (cudgel) routine following Balangir district selection trials.',
    fullAchievementStory:
      '[Sample Placeholder] Demonstrated crisp Gunshu transitions and stance control on the national sub-junior stage.',
    photo: '/assets/images/wushu/wushu-journey.jpg',
    featured: false,
  },
  {
    id: 'ach-5',
    level: 'international',
    ageGroup: 'Senior',
    medal: 'Gold',
    date: '2024-08-18',
    year: '2024',
    athleteName: '[Sample Athlete — International]',
    achievementTitle: '[Sample] International Invitational Selection',
    competitionName: 'South Asian Wushu Invitational [Sample]',
    competitionLocation: 'International Venue [Sample]',
    wushuEvent: 'Sanda',
    shortDescription:
      '[Sample Placeholder] Represented India after advancing through Balangir district, Odisha state, and national selection camps.',
    fullAchievementStory:
      '[Sample Placeholder] Milestone representation stemming from grassroots Balangir training halls through state and national selection trials.',
    photo: '/assets/images/achievements/award-ceremony-2.jpg',
    featured: false,
  },
  {
    id: 'ach-6',
    level: 'state',
    ageGroup: 'Super Junior',
    medal: 'Bronze',
    date: '2024-06-15',
    year: '2024',
    athleteName: '[Sample Athlete — Sub-Junior]',
    achievementTitle: '[Sample] State Bronze Medal · Sub-Junior Taolu',
    competitionName: 'Odisha State Sub-Junior Wushu Meet [Sample]',
    competitionLocation: 'Odisha [Sample]',
    wushuEvent: 'Taolu',
    shortDescription:
      '[Sample Placeholder] Podium finish in Sub-Junior foundational stance and straight-sword division.',
    fullAchievementStory:
      '[Sample Placeholder] Showcased early technical poise in Sub-Junior barehand and straight-sword routines.',
    photo: '/assets/images/wushu/sanda-bout.jpg',
    featured: false,
  },
];

export function computeMedalStats(records = []) {
  return {
    total: records.length,
    gold: records.filter((r) => r.medal === 'Gold').length,
    silver: records.filter((r) => r.medal === 'Silver').length,
    bronze: records.filter((r) => r.medal === 'Bronze').length,
    state: records.filter((r) => r.level === 'state').length,
    national: records.filter((r) => r.level === 'national').length,
    international: records.filter((r) => r.level === 'international').length,
    district: records.filter((r) => r.level === 'district').length,
  };
}
