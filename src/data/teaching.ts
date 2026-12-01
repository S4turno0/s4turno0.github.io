import type { L, Photo } from './types';

export const teachingDisclaimer: L = {
  zh: '以下依簡報「可開授課程（Syllabus Ready）」整理，是他可以支援的課程與教學做法，不是雲科大目前的正式課表。',
  en: 'The lists below follow the deck’s “courses he can offer (syllabus ready).” They are courses and teaching practices he can support, not an official current timetable at NYUST.',
};

export const teachingApproach: L = {
  zh: '他說明自己的 AI 與資料科學課程，都以機械訊號、材料加工與製造過程為核心案例，對應機械專業。全英語課（EMI）列有 Robotics 與 Feedback Control。基礎可開課程包含自動控制、機械設計與機電整合。',
  en: 'He describes his AI and data-science courses as built on machine signals, materials processing, and manufacturing, so they stay tied to mechanical engineering. English-medium courses listed are Robotics and Feedback Control. Foundational courses he can offer include automatic control, machine design, and electromechanical integration.',
};

export const teachingModes: { type: L; content: L; note: L }[] = [
  {
    type: { zh: '基礎必修', en: 'Foundational required courses' },
    content: { zh: '應用力學／自動控制／工程數學', en: 'Applied mechanics / automatic control / engineering mathematics' },
    note: { zh: '分擔系上教學，替學生打下專業根基。', en: 'Share the department’s teaching and give students a firm base.' },
  },
  {
    type: { zh: '全英語授課（EMI）', en: 'English-medium instruction' },
    content: { zh: 'Robotics／Feedback Control', en: 'Robotics / Feedback Control' },
    note: { zh: '配合學校雙語教學。', en: 'Aligned with the university’s bilingual teaching policy.' },
  },
  {
    type: { zh: '特色選修', en: 'Distinctive electives' },
    content: { zh: '深度學習於機電應用', en: 'Deep learning for electromechanical applications' },
    note: { zh: '培養跨領域整合。', en: 'For cross-disciplinary integration.' },
  },
  {
    type: { zh: '教學方法', en: 'How the courses are taught' },
    content: { zh: 'Project-based Learning；Hands-on 實作與競賽', en: 'Project-based learning; hands-on work and competitions' },
    note: { zh: '強調實驗室實作，並參與上銀智慧機械競賽等。', en: 'Laboratory work, including contests such as the 上銀 intelligent-machinery competition.' },
  },
];

export const yearLabels: L[] = [
  { zh: '第一學年', en: 'Year 1' },
  { zh: '第二學年', en: 'Year 2' },
  { zh: '第三學年', en: 'Year 3' },
  { zh: '第四學年', en: 'Year 4' },
];

export const undergradRows: { term: L; cells: L[] }[] = [
  {
    term: { zh: '上學期（必修）', en: 'Fall (required)' },
    cells: [
      { zh: '計算機概論', en: 'Introduction to computers' },
      { zh: '材料力學', en: 'Mechanics of materials' },
      { zh: '自動控制、機械設計', en: 'Automatic control; machine design' },
      { zh: '', en: '' },
    ],
  },
  {
    term: { zh: '下學期（必修）', en: 'Spring (required)' },
    cells: [
      { zh: '應用力學（一）', en: 'Applied mechanics (I)' },
      { zh: '工程材料（一）', en: 'Engineering materials (I)' },
      { zh: '機械工程實驗（二）', en: 'Mechanical engineering laboratory (II)' },
      { zh: '', en: '' },
    ],
  },
  {
    term: { zh: '上學期（選修）', en: 'Fall (elective)' },
    cells: [
      { zh: '機械設計', en: 'Machine design' },
      { zh: '', en: '' },
      { zh: '數據分析與機器學習、機械設計、半導體物理與元件', en: 'Data analysis and machine learning; machine design; semiconductor physics and devices' },
      { zh: '半導體製程設備、精密機械概論、機器人學概論', en: 'Semiconductor process equipment; introduction to precision machinery; introduction to robotics' },
    ],
  },
  {
    term: { zh: '下學期（選修）', en: 'Spring (elective)' },
    cells: [
      { zh: '工程圖學', en: 'Engineering graphics' },
      { zh: '', en: '' },
      { zh: '計算機程式與應用、可靠度工程、車用智慧電控系統原理與實務', en: 'Computer programming and applications; reliability engineering; principles and practice of automotive intelligent electronic control' },
      { zh: '品質工程、沖壓模具技術', en: 'Quality engineering; stamping-die technology' },
    ],
  },
  {
    term: { zh: '其他專精課程', en: 'Other specialized courses' },
    cells: [
      { zh: '機電整合', en: 'Electromechanical integration' },
      { zh: '系統動態', en: 'System dynamics' },
      { zh: '', en: '' },
      { zh: '專利法概論、機器學習', en: 'Introduction to patent law; machine learning' },
    ],
  },
];

export const gradYearLabels: L[] = [
  { zh: '第一學年', en: 'Year 1' },
  { zh: '第二學年', en: 'Year 2' },
];

export const gradRows: { term: L; cells: L[] }[] = [
  {
    term: { zh: '上學期（選修）', en: 'Fall (elective)' },
    cells: [
      { zh: '科技英文、專利法概論、半導體製程技術、創意性機構設計、有限元素分析方法', en: 'Technical English; introduction to patent law; semiconductor process technology; creative mechanism design; finite-element methods' },
      { zh: '微機電系統設計', en: 'MEMS design' },
    ],
  },
  {
    term: { zh: '下學期（選修）', en: 'Spring (elective)' },
    cells: [
      { zh: '機器人學、最佳化設計、塑性力學、智慧工業技術與應用、機器深度學習基本原理與程式實現', en: 'Robotics; optimum design; plasticity; intelligent industrial technology and applications; principles and programming of deep learning' },
      { zh: '進階圖控程式應用', en: 'Advanced graphical-control programming' },
    ],
  },
];

export const gradNote: L = {
  zh: '研究所表格的「必修」列在簡報中為空白。',
  en: 'The “required” row of the graduate table is blank in the deck.',
};

export const mentoringNote: L = {
  zh: '簡報沒有完整的指導研究生名單或在學人數。下列競賽與榮譽多與僑光科技大學時期有關。',
  en: 'The deck does not list a full roster of advisees or a headcount. The contests and honors below are mostly from the Overseas Chinese University years.',
};

export interface HonorItem {
  title: L;
  body: L;
  photos: Photo[];
}

export const mentoring: HonorItem[] = [
  {
    title: {
      zh: '2024 台北 IIIC 國際創新發明競賽金牌',
      en: '2024 IIIC International Innovation & Invention Competition, Taipei, gold',
    },
    body: {
      zh: '輔導學生黃清楓、楊嘉祐、龔宏恩。作品「智能寵物照護助手」以穩定氣流設計貓咪烘乾設備，均勻分配風量，減少焦慮並縮短乾燥時間。設備內建攝影機與重量感測器，可即時監測寵物健康與安全。',
      en: 'Students advised: 黃清楓, 楊嘉祐, and 龔宏恩. “Intelligent pet-care assistant” is a cat dryer with a steady, even airflow meant to reduce anxiety and drying time, plus a camera and a weight sensor to watch the animal’s health and safety.',
    },
    photos: [
      {
        src: '/images/students/award-iiic-pet-care-gold-2024.jpg',
        alt: { zh: '2024 IIIC 金牌：智能寵物照護助手合影', en: '2024 IIIC gold: intelligent pet-care assistant' },
      },
    ],
  },
  {
    title: {
      zh: '2025 總統教育獎奮發向上獎',
      en: '2025 Presidential Education Award for perseverance',
    },
    body: {
      zh: '2024 年輔導學生張意昀，榮獲 2025 總統教育獎奮發向上獎。',
      en: 'Student 張意昀, advised in 2024, received the 2025 Presidential Education Award for perseverance.',
    },
    photos: [
      {
        src: '/images/students/award-presidential-education-2025.jpg',
        alt: { zh: '張意昀 2025 總統教育獎奮發向上獎相關合影', en: 'Photo related to the 2025 Presidential Education Award for 張意昀' },
      },
    ],
  },
  {
    title: {
      zh: '2024 僑光科技大學「永續校園」創意競賽決賽第一名',
      en: '2024 Overseas Chinese University “Sustainable Campus” creative contest, first place',
    },
    body: {
      zh: '作品「循環工程智造，啟發未來機器人教育」。',
      en: 'Work: “Circular engineering and intelligent making, inspiring future robotics education.”',
    },
    photos: [
      {
        src: '/images/students/award-ocu-sustainability-competition-2024.jpg',
        alt: { zh: '2024 僑光永續校園創意競賽合影', en: '2024 OCU sustainable-campus contest' },
      },
    ],
  },
  {
    title: {
      zh: '僑光科技大學校內創意競賽第一名與佳作',
      en: 'Overseas Chinese University on-campus creative contest: first prize and honorable mention',
    },
    body: {
      zh: '獎狀上可見「全致力」。簡報同時放了第一名與佳作獎狀。',
      en: 'The certificates show 「全致力」. The deck includes both a first-prize certificate and an honorable mention.',
    },
    photos: [
      { src: '/images/students/certificate-ocu-first-prize-a.jpg', alt: { zh: '僑光校內創意競賽第一名獎狀', en: 'OCU on-campus contest, first-prize certificate' } },
      { src: '/images/students/certificate-ocu-first-prize-b.jpg', alt: { zh: '僑光校內創意競賽第一名獎狀（另一張）', en: 'OCU on-campus contest, another first-prize certificate' } },
      { src: '/images/students/certificate-ocu-honorable-mention.jpg', alt: { zh: '僑光校內創意競賽佳作獎狀', en: 'OCU on-campus contest, honorable mention' } },
    ],
  },
  {
    title: {
      zh: '2025 中國工程學會研討會',
      en: '2025 conference paper (the deck names 中國工程學會)',
    },
    body: {
      zh: '輔導專題生投稿。簡報寫「目前已經進入決賽」。組別 2：鄭淳詩、王孝裕、陳勛豪、張宏揚、孫友朋、袁中泉。畫面作品為「AI 協作導覽系統：多模態感知與專家化知識傳承之應用」。另一張圖是 2025 中國工程師學會第 71 屆年會暨全國學術研討會橫幅。簡報未附影片。',
      en: 'Advised project students on a submission. The deck says the work had reached the final. Group 2: 鄭淳詩, 王孝裕, 陳勛豪, 張宏揚, 孫友朋, 袁中泉. The piece shown is “AI collaborative guide: multimodal perception and expert knowledge transfer.” A separate banner is for the 71st annual conference of the Chinese Institute of Engineers, 2025. The video is not in this pack.',
    },
    photos: [
      { src: '/images/students/project-ai-tour-guide-poster.jpg', alt: { zh: 'AI 協作導覽系統海報', en: 'Poster for the AI collaborative guide' } },
      { src: '/images/students/project-ai-tour-guide-banner.jpg', alt: { zh: '2025 中國工程師學會第 71 屆年會橫幅', en: 'Banner of the 71st CIE annual conference, 2025' } },
      { src: '/images/students/conference-manuscript-screenshot-1.jpg', alt: { zh: '專題生研討會稿件畫面之一', en: 'Student conference manuscript, screen one' } },
      { src: '/images/students/conference-manuscript-screenshot-2.jpg', alt: { zh: '專題生研討會稿件畫面之二', en: 'Student conference manuscript, screen two' } },
    ],
  },
];
