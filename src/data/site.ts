import type { L } from './types';

/**
 * Site-wide profile and contact.
 *
 * Phone, ORCID, and Google Scholar are still unknown. Leave them as empty
 * strings and the contact page hides those rows. Fill them in here when ready.
 *
 * Department title was confirmed by the owner after the source deck, which
 * itself only printed 「國立雲林科技大學　助理教授」 without a department.
 */
export const profile = {
  name: { zh: '王孝裕', en: 'Hsiao-Yu Wang' } satisfies L,
  /** Cover of the source deck uses this English name. */
  alsoKnownAs: 'Shon Wang',
  degree: { zh: '博士', en: 'Ph.D.' } satisfies L,
  affiliation: {
    zh: '國立雲林科技大學 電機工程系 助理教授',
    en: 'Assistant Professor, Department of Electrical Engineering, National Yunlin University of Science and Technology (YunTech)',
  } satisfies L,
  title: { zh: '助理教授', en: 'Assistant Professor' } satisfies L,
  department: { zh: '電機工程系', en: 'Department of Electrical Engineering' } satisfies L,
  university: {
    zh: '國立雲林科技大學',
    en: 'National Yunlin University of Science and Technology (YunTech)',
  } satisfies L,
  /** Short form for the header brand. */
  affiliationShort: { zh: '雲科大 電機工程系 助理教授', en: 'Asst. Prof. · EE · YunTech' } satisfies L,
  universityShort: {
    zh: '國立雲林科技大學',
    en: 'National Yunlin University of Science and Technology',
  } satisfies L,
  /** Appointment start, from the résumé table. */
  since: '2026/08',
  portrait: {
    src: '/images/portrait/portrait-hsiao-yu-wang.jpg',
    alt: {
      zh: '王孝裕博士個人照',
      en: 'Portrait of Dr. Hsiao-Yu Wang',
    } satisfies L,
  },
  headshot: {
    src: '/images/portrait/portrait-hsiao-yu-wang-headshot.jpg',
    alt: {
      zh: '王孝裕博士大頭照',
      en: 'Headshot of Dr. Hsiao-Yu Wang',
    } satisfies L,
  },
};

/** Official links. Both URLs were checked to return HTTP 200 on 2026-12-01. */
export const links = {
  university: 'https://www.yuntech.edu.tw/',
  department: 'https://uee.yuntech.edu.tw/',
};

export const contact = {
  email: 'shon0808@yuntech.edu.tw',
  office: {
    zh: '國立雲林科技大學 工程二館 EL231',
    en: 'Room EL231, Engineering Building II, YunTech',
  } satisfies L,
  /** Hidden on the site while empty. */
  phone: '',
  /** Hidden while empty. Example: https://orcid.org/0000-0000-0000-0000 */
  orcid: '',
  /** Hidden while empty. Full Google Scholar profile URL. */
  googleScholar: '',
};

export const nav: { href: string; label: L }[] = [
  { href: '/', label: { zh: '首頁', en: 'Home' } },
  { href: '/about/', label: { zh: '關於', en: 'About' } },
  { href: '/research/', label: { zh: '研究', en: 'Research' } },
  { href: '/industry/', label: { zh: '產學', en: 'Industry' } },
  { href: '/publications/', label: { zh: '著作', en: 'Publications' } },
  { href: '/teaching/', label: { zh: '教學', en: 'Teaching' } },
  { href: '/honors/', label: { zh: '榮譽', en: 'Honors' } },
  { href: '/contact/', label: { zh: '聯絡', en: 'Contact' } },
];

export const intro = {
  lead: {
    zh: '專長結合 AI 智慧製造、感測與控制、邊緣運算及永續機電應用，具十五年產業實務經驗，熟悉中部產業鏈與 AI 技術轉移，致力於建構「產業導向 × 科學驗證 × 永續創新」之教育研究生態系。',
    en: 'His work combines AI for smart manufacturing, sensing and control, edge computing, and sustainable electromechanical applications. He has fifteen years of industry practice, knows the industrial chain of central Taiwan and AI technology transfer, and works toward an education-and-research ecosystem of “industry orientation × scientific validation × sustainable innovation.”',
  } satisfies L,
  expertise: {
    zh: '專長領域：AI 智慧製造、邊緣 AI 控制、精密機電整合與永續能源應用。',
    en: 'Areas of expertise: AI smart manufacturing, edge-AI control, precision electromechanical integration, and sustainable energy applications.',
  } satisfies L,
  vision: {
    zh: '研究願景：結合 AI 與感測技術，發展智慧製程診斷與永續機電控制，落實教研並重。',
    en: 'Research vision: combine AI and sensing to develop intelligent process diagnosis and sustainable electromechanical control, and to hold teaching and research together.',
  } satisfies L,
};
