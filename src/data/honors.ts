import type { L, Photo } from './types';

export interface AwardItem {
  title: L;
  body: L;
  photos?: Photo[];
}

/** Listed awards. The 2018 Innotech silver is kept in its own group. */
export const listedAwards: AwardItem[] = [
  {
    title: {
      zh: '2021 中國電機工程學會傑出電機工程師獎',
      en: '2021 Chinese Institute of Electrical Engineering Outstanding Electrical Engineer Award',
    },
    body: {
      zh: '證書英文作 Mr. Hsiao-Yu Wang，理事長謝繼茂，英文日期 Dec. 17, 2021。',
      en: 'The certificate names Mr. Hsiao-Yu Wang, chairman 謝繼茂, dated Dec. 17, 2021.',
    },
    photos: [
      {
        src: '/images/awards/award-ciee-outstanding-electrical-engineer-2021.jpg',
        alt: { zh: '2021 傑出電機工程師獎證書', en: '2021 Outstanding Electrical Engineer certificate' },
      },
    ],
  },
  {
    title: {
      zh: '2021 台灣精密工程學會傑出工程師獎',
      en: '2021 Outstanding Engineer Award, Taiwan Society for Precision Engineering',
    },
    body: {
      zh: '簡報另有 110 年台灣精密工程學會 × 盟立集團「精密工程專題與論文獎」頒獎合影，王孝裕在右。',
      en: 'The deck also shows the 2021 (ROC year 110) TSPE × Mirle “precision engineering project and paper award” ceremony. Dr. Wang stands on the right.',
    },
    photos: [
      {
        src: '/images/awards/award-precision-engineering-ceremony-2021.jpg',
        alt: { zh: '2021 精密工程專題與論文獎頒獎合影，王孝裕在右', en: '2021 precision-engineering award ceremony; Dr. Wang on the right' },
      },
    ],
  },
  {
    title: {
      zh: '2021 台灣技術交易發明展金牌、銀牌',
      en: '2021 Taiwan technology-transaction invention fair: gold and silver',
    },
    body: {
      zh: '與 2020 年的金牌、以及 2018 年創新技術博覽會銀牌，是不同年份、不同展覽，分開登錄。',
      en: 'Separate from the 2020 gold medal and from the 2018 Innotech silver. Different years and different fairs.',
    },
  },
  {
    title: {
      zh: '2020 台灣技術交易發明展金牌',
      en: '2020 Taiwan technology-transaction invention fair: gold',
    },
    body: {
      zh: '簡報條列的 2020 年技術交易發明展金牌。',
      en: 'The 2020 technology-transaction gold medal, as listed on the awards slide.',
    },
  },
  {
    title: {
      zh: '2020 R&D 100 Award',
      en: '2020 R&D 100 Award',
    },
    body: {
      zh: '獎座致贈 Institute for Information Industry，WANG, HSIAO-YU，技術名稱 “Production Decision Support System (PDSS) with Digital Twins Solution for Bicycle Industry”，並寫 Selected as One of the 100 Most Technologically Significant New Products of the Year in Software/Services。主辦為《R&D World》。簡報引《芝加哥論壇報》稱此獎為 “The Oscars of Invention”。2020 年台灣有 6 項技術獲獎，其中資策會「數位孿生品質決策支援系統（PDSS）」由當時地方創生處中區中心王孝裕主任帶領的團隊取得。原影片未收入，僅留封面。',
      en: 'The plaque is presented to the Institute for Information Industry, WANG, HSIAO-YU, for “Production Decision Support System (PDSS) with Digital Twins Solution for Bicycle Industry,” selected as one of the 100 most technologically significant new products of the year in Software/Services. Organizer: R&D World. The deck quotes the Chicago Tribune’s “Oscars of Invention.” In 2020, six technologies from Taiwan won; III’s digital-twin PDSS was taken by the team led by Director Hsiao-Yu Wang at the central regional center of the Regional Revitalization Service Division. The video is not in this pack; the poster remains.',
    },
    photos: [
      { src: '/images/awards/award-rd100-plaque-2020.jpg', alt: { zh: '2020 R&D 100 獎座特寫', en: '2020 R&D 100 plaque' } },
      { src: '/images/awards/award-rd100-certificate-document.jpg', alt: { zh: 'R&D 100 相關證書文件', en: 'R&D 100 certificate document' } },
      { src: '/images/awards/award-rd100-team-photo-2020.jpg', alt: { zh: '2020 R&D 100 團隊合影', en: '2020 R&D 100 team photo' } },
      { src: '/images/research/video-poster-rd100-bicycle-ai.jpg', alt: { zh: '自行車主動式 AI 品質監控與預測系統影片封面（原片未收錄）', en: 'Poster for the bicycle active AI quality film (video not included)' } },
    ],
  },
  {
    title: {
      zh: '2020 全球 ICT 卓越獎',
      en: '2020 Global ICT Excellence Award',
    },
    body: {
      zh: '簡報英文作 2020 GLOBAL ICT EXCELLENCE AWARD。',
      en: 'Printed on the slide as 2020 GLOBAL ICT EXCELLENCE AWARD.',
    },
  },
];

/** Kept apart from the 2020/2021 technology-transaction medals. */
export const innotech2018: AwardItem = {
  title: {
    zh: '2018 台灣創新技術博覽會發明競賽銀牌',
    en: '2018 Taiwan Innotech Expo invention contest, silver',
  },
  body: {
    zh: '專利「多軸機器手臂及其調整方法」。發明人含邱宏昇、王孝裕等，專利權人／申請人為資策會。2018 年 9 月 29 日於臺北市。此銀牌不是 2020 或 2021 年的台灣技術交易發明展獎項。',
    en: 'Patent “Multi-axis robot arm and its adjustment method.” Inventors include 邱宏昇 and 王孝裕; the applicant is the Institute for Information Industry. Taipei, 29 September 2018. This silver medal is not a 2020 or 2021 technology-transaction medal.',
  },
  photos: [
    {
      src: '/images/awards/award-taiwan-innotech-expo-2018-silver.jpg',
      alt: { zh: '2018 台灣創新技術博覽會發明競賽銀牌證書', en: '2018 Taiwan Innotech Expo silver certificate' },
    },
  ],
};

export const paperAwards: L = {
  zh: '會議論文獎另見著作頁：2021 Best Award，以及 2024 SGIoT Best Paper Award。',
  en: 'Conference paper awards are also on the publications page: 2021 Best Award, and the 2024 SGIoT Best Paper Award.',
};

export const mediaNote: L = {
  zh: '投影片標題「相關報導」，資料來源寫數位時代。簡報沒有完整標題、日期或網址。',
  en: 'The slide is titled “related reports,” sourced to Business Next (數位時代). The deck does not give full headlines, dates, or URLs.',
};

export const media: { quote: L; caption: L; photo: Photo }[] = [
  {
    quote: {
      zh: '「王孝裕指出，推動數位轉型需要企業主的決心及資源的投入。……」',
      en: '“Hsiao-Yu Wang pointed out that digital transformation takes the owner’s resolve and real resources. …”',
    },
    caption: {
      zh: '圖說：資策會協助巨全金屬進行數位轉型，提高產線效能。',
      en: 'Caption: the Institute for Information Industry helped 巨全金屬 with digital transformation and line performance.',
    },
    photo: {
      src: '/images/media/news-bnext-juchuan-metal.jpg',
      alt: { zh: '數位時代報導截圖：巨全金屬數位轉型', en: 'Business Next clipping: 巨全金屬 digital transformation' },
    },
  },
  {
    quote: {
      zh: '圖說：「資策會地方創生服務處協助並加速推動環鴻科技的智慧製造發展。圖／數位時代／攝」。王孝裕在照片右側。',
      en: 'Caption: the Regional Revitalization Service Division of the Institute for Information Industry helped speed 環鴻科技’s smart-manufacturing work. Photo / Business Next. Dr. Wang is on the right.',
    },
    caption: {
      zh: '數位時代頁面截圖，與環鴻科技智慧製造有關。',
      en: 'A Business Next page capture related to 環鴻科技 smart manufacturing.',
    },
    photo: {
      src: '/images/media/news-bnext-usi-smart-manufacturing.jpg',
      alt: { zh: '數位時代報導截圖：環鴻科技智慧製造，王孝裕在右', en: 'Business Next clipping: USI smart manufacturing, Dr. Wang on the right' },
    },
  },
];

export const outreachNote: L = {
  zh: '至各中小學偏鄉地區提供科技教育活動。簡報只有這一句，沒有學校名單或場次。另有 114 年度教育部 USR 前導型計畫「健康空淨，永續環境計畫」（委託金額 15 萬），見產學頁。',
  en: 'Science and technology activities at elementary and junior-high schools in rural areas. The deck gives that sentence only: no school list and no session count. There is also the 2025 Ministry of Education USR seed project “healthy air, sustainable environment” (NT$150,000), listed on the industry page.',
};

export const outreach: Photo[] = [1, 2, 3, 4, 5].map((n) => ({
  src: `/images/outreach/usr-stem-education-0${n}.jpg`,
  alt: {
    zh: `偏鄉中小學科技教育活動照片 ${n}/5`,
    en: `Rural school science-education visit ${n} of 5`,
  },
}));
