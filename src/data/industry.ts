import type { L, Photo } from './types';

export interface MoneyProject {
  name: L;
  sponsor: L;
  amount: string;
}

/**
 * Projects listed under 「僑光科技大學個人目前執行產學合作計畫」 for year 114.
 *
 * The source deck lists 「114年半導體製程設備品質關聯分析預測研究計畫」
 * (工業技術研究院, 30萬) twice in a row — slides.md slide 9 and content.md §9.1.
 * It is listed once here. Possible duplicate paste; confirm with the owner.
 */
export const ocuProjects: MoneyProject[] = [
  {
    name: {
      zh: '114年智慧電動車充電技術與系統用研究調查計畫',
      en: '2025 (ROC year 114) research survey on smart electric-vehicle charging technology and systems',
    },
    sponsor: { zh: '工業技術研究院', en: 'Industrial Technology Research Institute' },
    amount: '95萬',
  },
  {
    name: {
      zh: '114年半導體製程設備品質關聯分析預測研究計畫',
      en: '2025 (ROC year 114) research project on quality-correlation analysis and prediction for semiconductor process equipment',
    },
    sponsor: { zh: '工業技術研究院', en: 'Industrial Technology Research Institute' },
    amount: '30萬',
  },
  {
    name: {
      zh: '114年資料擷取與連結測試報告',
      en: '2025 (ROC year 114) data-acquisition and connection test report',
    },
    sponsor: { zh: '自行車中心', en: 'Bicycle Center' },
    amount: '15萬',
  },
  {
    name: {
      zh: '114年度補助教師推動大學社會責任實踐前導型計畫：健康空淨，永續環境計畫',
      en: '2025 (ROC year 114) Ministry of Education seed grant for university social responsibility: healthy air, sustainable environment',
    },
    sponsor: { zh: '教育部', en: 'Ministry of Education' },
    amount: '15萬',
  },
];

export const iiiHostNote: L = {
  zh: '以下為任職資策會期間的跨單位科專與民收，簡報稱擔任計畫主持人。「本處」指當時所屬單位。總經費 6,750 萬與技術處投入經費 6,707 萬是簡報另標的彙總，與分項及民收數字並陳，簡報未說明是否同一口徑。',
  en: 'Government and industry figures from his years at the Institute for Information Industry. The deck says he served as project principal investigator. “This division” is the unit he belonged to then. The deck also prints totals of NT$67.5 million and NT$67.07 million from the Department of Industrial Technology beside the line items and non-government revenue, without saying whether they share one accounting basis.',
};

export const iiiProjects: { text: L }[] = [
  {
    text: {
      zh: 'FY111 韌性決策支援系統計畫：總經費 6,000 萬，本處 4,000 萬（工研院／金屬中心）。',
      en: 'FY111 resilient decision-support system: total NT$60 million, this division NT$40 million (ITRI / Metal Industries Research & Development Centre).',
    },
  },
  {
    text: {
      zh: 'FY108–111 工業局 AI 加值智慧製造產業推廣計畫：本處分包 2,400 萬／每年（工研院／資策會／金屬中心）。',
      en: 'FY108–111 IDB program to promote AI-enhanced smart manufacturing: this division’s subcontract NT$24 million per year (ITRI / III / MIRDC).',
    },
  },
  {
    text: {
      zh: 'FY106 技術處面板產線轉型封測產業之應用先期評估計畫：2,000 萬，本處 350 萬（工研院／資策會）。',
      en: 'FY106 DoIT preliminary assessment of converting panel lines toward semiconductor assembly and test: NT$20 million, this division NT$3.5 million (ITRI / III).',
    },
  },
];

export const revenueNote: L = {
  zh: '簡報用語為「成果應用創高效民收累積四千萬以上」。',
  en: 'The deck’s wording: non-government revenue from applying the results accumulated to more than NT$40 million.',
};

export const revenue: L[] = [
  {
    zh: 'FY108–109 日月光、環鴻科技研發收入 750 萬。',
    en: 'FY108–109 R&D income from 日月光 and 環鴻科技: NT$7.5 million.',
  },
  {
    zh: 'FY109 民收達 2,000 萬以上：華新麗華 285 萬、福壽 250 萬、友達 150 萬、旺欉 123 萬、信榮 102 萬、鋐光 120 萬等。',
    en: 'FY109 non-government revenue above NT$20 million, including 華新麗華 2.85, 福壽 2.50, 友達 1.50, 旺欉 1.23, 信榮 1.02, and 鋐光 1.20 (million NT$).',
  },
  {
    zh: 'FY108 民收達 1,000 萬元以上：環鴻 350 萬、科智 100 萬、巨全 100 萬、墨達斯 100 萬等。',
    en: 'FY108 non-government revenue above NT$10 million, including 環鴻 3.50, 科智 1.00, 巨全 1.00, and 墨達斯 1.00 (million NT$).',
  },
  {
    zh: 'FY105–107 民收達 1,000 萬以上：協易機械、鋐光、東元、瀛海、高田、亞郁等公司。',
    en: 'FY105–107 non-government revenue above NT$10 million, including 協易機械, 鋐光, 東元, 瀛海, 高田, and 亞郁.',
  },
];

export const bicycleAlliance: L[] = [
  {
    zh: '推動中部自行車 AI 數位轉型聯盟，以 SWAT 打造全國產化自行車零組件產線。',
    en: 'Promoted a central-Taiwan bicycle AI digital-transformation alliance, using SWAT to build a fully localized bicycle-component line.',
  },
  {
    zh: '輔導世界最大公共單車座樁廠巨全金屬數位轉型，取得國際大單。',
    en: 'Advised 巨全金屬, which the deck calls the world’s largest public-bicycle dock plant, on digital transformation that won an international order.',
  },
  {
    zh: '協助東元精電導入智慧化應用，串聯供應鏈，建立 AI 精準預測馬達產線。',
    en: 'Helped 東元精電 adopt smart applications, link the supply chain, and build an AI line that predicts motors precisely.',
  },
  {
    zh: '輔導環鴻科技導入智慧製造解決方案，建置 SMART-SMT 產線，並獲得集團研發獎。',
    en: 'Advised 環鴻科技 on a smart-manufacturing solution, built a SMART-SMT line, and the work received a group R&D award.',
  },
];

export const caseDisclaimer: L = {
  zh: '以下案例出自簡報「過往工作資歷」，多為資策會時期或更早的產學合作成果，並非現職實驗室的獨家技術。簡報有寫角色或單位的地方照錄；只剩標題與圖的案例，不另補角色。',
  en: 'These cases come from the deck’s “past work” appendix. Most are results from the Institute for Information Industry years or earlier collaborations, not exclusive technology of the present laboratory. Roles are stated only where the deck states them.',
};

export interface CaseBlock {
  id: string;
  title: L;
  paragraphs: L[];
  photos: Photo[];
}

export const cases: CaseBlock[] = [
  {
    id: '5g',
    title: {
      zh: '英業達與三立：5G 遠端製播暨虛實技術應用開發',
      en: 'Inventec and Sanlih: 5G remote production and virtual–physical applications',
    },
    paragraphs: [
      {
        zh: '簡報在「資策會成功案例解析」系列下列出此標題與兩張系統示意圖，沒有另外的角色或數據說明。',
        en: 'Under the deck’s “III success cases” series, this entry is a title plus two system diagrams, with no further role or figures.',
      },
    ],
    photos: [
      {
        src: '/images/research/figure-5g-remote-production-1.jpg',
        alt: { zh: '5G 遠端製播暨虛實技術應用示意圖之一', en: 'Diagram of the 5G remote-production application, first sheet' },
      },
      {
        src: '/images/research/figure-5g-remote-production-2.jpg',
        alt: { zh: '5G 遠端製播暨虛實技術應用示意圖之二', en: 'Diagram of the 5G remote-production application, second sheet' },
      },
    ],
  },
  {
    id: 'hongkuang',
    title: {
      zh: '鋐光實業等品質預診示範',
      en: 'Hongkuang quality prognosis demonstration',
    },
    paragraphs: [
      {
        zh: '投影片以 PHM 機器設備預診斷與換刀備件切換預測的示範畫面，以及成果數字圖呈現。簡報備註沒有另寫正文。圖說記載團隊合影主題為「整合製程之品質關聯資訊，穩定良率」，並標品質良率提升 10%、決策效率提升 22%。示範動畫原為 GIF，此處為第 1 幀與中段幀。',
        en: 'The slide shows PHM machine pre-diagnosis and tool-change spare-part prediction, plus result figures. Speaker notes add no further prose. The team-photo caption in the image notes reads “integrate in-process quality information and stabilize yield,” marked as a 10% quality-yield gain and a 22% gain in decision efficiency. The original demos were GIFs; the stills are the first frame and a middle frame.',
      },
    ],
    photos: [
      {
        src: '/images/industry/case-hongkuang-quality-team.jpg',
        alt: {
          zh: '鋐光實業「整合製程之品質關聯資訊，穩定良率」團隊合影',
          en: 'Hongkuang team photo on integrating in-process quality information',
        },
      },
      {
        src: '/images/research/figure-hongkuang-results-1.jpg',
        alt: { zh: '鋐光實業品質關聯與良率提升成果數字圖', en: 'Hongkuang figure of quality-correlation and yield results' },
      },
      {
        src: '/images/research/figure-hongkuang-results-2.jpg',
        alt: { zh: '導入品質預診等效益數據圖', en: 'Figure of benefits after introducing quality prognosis' },
      },
      {
        src: '/images/research/demo-phm-machine-diagnosis-frame01.jpg',
        alt: { zh: 'PHM 機器設備預診斷示範，第 1 幀', en: 'PHM machine pre-diagnosis demo, first frame' },
      },
      {
        src: '/images/research/demo-phm-machine-diagnosis-frame-mid.jpg',
        alt: { zh: 'PHM 機器設備預診斷示範，中段幀', en: 'PHM machine pre-diagnosis demo, middle frame' },
      },
      {
        src: '/images/research/demo-tool-change-prediction-frame01.jpg',
        alt: { zh: '換刀備件切換預測示範，第 1 幀', en: 'Tool-change spare prediction demo, first frame' },
      },
      {
        src: '/images/research/demo-tool-change-prediction-frame-mid.jpg',
        alt: { zh: '換刀備件切換預測示範，中段幀', en: 'Tool-change spare prediction demo, middle frame' },
      },
    ],
  },
  {
    id: 'smt',
    title: {
      zh: '消費性電子／SMT：中部電子大廠',
      en: 'Consumer electronics / SMT: an electronics manufacturer in central Taiwan',
    },
    paragraphs: [
      {
        zh: '問題：設備平均故障率 0.25%，其中部品老化約 40%（驅動器、馬達、加熱器）。設備誤判率 0.57%，異常時需人工複判，每月品質不良分析耗時 420 小時。',
        en: 'Problem: mean equipment failure rate 0.25%, of which aging parts were about 40% (drives, motors, heaters). False-call rate 0.57%; exceptions needed manual rejudgment, and monthly defect analysis took 420 hours.',
      },
      {
        zh: '效益（SMT 創新服務平台）：設備健康預診斷使故障率降低 40%；於異常前更換部品，每月每一產線預期減少維修成本 16,450 元、停機 35 小時（19,950 元／每一產線）。品質關聯分析把示範產線的不良成因分析由 420 小時降到 2.5 小時／月，預期加速 20%。',
        en: 'Results on the SMT service platform: health pre-diagnosis cut the failure rate by 40%. Replacing parts before failure was expected to save NT$16,450 in repair cost and 35 hours of downtime per line per month (NT$19,950 per line). Correlation analysis cut root-cause work on the demo line from 420 hours to 2.5 hours per month, an expected 20% speed-up.',
      },
    ],
    photos: [
      { src: '/images/research/figure-smt-case-photo.jpg', alt: { zh: '中部電子大廠 SMT 案例相關照片', en: 'Photo from the central-Taiwan electronics SMT case' } },
      { src: '/images/research/figure-smt-dashboard-1.jpg', alt: { zh: 'SMT 創新服務平台操作畫面之一', en: 'SMT service platform, screen one' } },
      { src: '/images/research/figure-smt-dashboard-2.jpg', alt: { zh: 'SMT 創新服務平台操作畫面之二', en: 'SMT service platform, screen two' } },
      { src: '/images/research/figure-smt-bar-chart.jpg', alt: { zh: 'SMT 案例長條統計圖', en: 'SMT case bar chart' } },
      { src: '/images/research/figure-smt-pie-chart.jpg', alt: { zh: 'SMT 案例圓餅統計圖', en: 'SMT case pie chart' } },
    ],
  },
  {
    id: 'lieguang',
    title: {
      zh: '烈光企業：汽車零組件稼動效率',
      en: 'Lieguang: uptime for automotive components',
    },
    paragraphs: [
      {
        zh: '國產車銷量下滑後，鈑金廠向外搶單，但批量變小、交期變短，生產常中斷而原因不明，檢測與調整耗用 24 小時。導入 ACT 與生產評分優化系統，驗證機台為油壓沖床連續線（1000/800/600/600）。',
        en: 'After domestic car sales fell, the sheet-metal plant sought export orders, but batches shrank and lead times tightened. Stops were frequent and unexplained; inspection and adjustment took 24 hours. The plant adopted ACT and a production-scoring system on a hydraulic-press tandem line (1000/800/600/600).',
      },
      {
        zh: '即時分析 4 部各 535 點 PLC，以及壓力、溫度、位置、電流 4 類感測器，於 50 ms 內運算生產評分。中斷肇因分析由 1 日縮短為 1 小時；稼動率由 31% 提升至 42%（提升 11 個百分點）。',
        en: 'Four PLCs of 535 points each, plus pressure, temperature, position, and current sensors, were scored within 50 ms. Stop-cause analysis fell from one day to one hour. Utilization rose from 31% to 42% (11 percentage points).',
      },
    ],
    photos: [
      { src: '/images/research/figure-lieguang-stamping-line.jpg', alt: { zh: '烈光企業油壓沖床連續線現場', en: 'Lieguang hydraulic-press tandem line' } },
      { src: '/images/research/figure-lieguang-production-score.jpg', alt: { zh: 'ACT 與生產評分優化系統畫面', en: 'ACT and production-scoring screen' } },
      { src: '/images/research/figure-hydraulic-press-scoring.jpg', alt: { zh: '油壓沖床與生產評分示意', en: 'Hydraulic press and production-score diagram' } },
    ],
  },
  {
    id: 'opcua',
    title: {
      zh: '與虎尾科技大學共同發展的機械手臂閘道器',
      en: 'Robot-arm gateway developed with National Formosa University',
    },
    paragraphs: [
      {
        zh: '問題是手臂應用侷限、缺乏上下料與後製程等多元用法，而且沒有共通通訊、難以協同、不易進實際產線。與虎尾科技大學合作打造機械手臂聯網系統與通訊閘道，可串聯 FANUC、Delta、TOSHIBA、EPSON、安川，並以 OPC UA（Node、Method、Event）監控產線手臂。簡報註記當時為自主投資與學界經營，用以補強技術缺口，並提到自動化產線實驗室。',
        en: 'Arms were stuck in narrow tasks, with no shared protocol for loading, downstream processes, or coordination, so line deployment was hard. With National Formosa University he built a networking system and communications gateway for FANUC, Delta, Toshiba, Epson, and Yaskawa, monitoring arms over OPC UA (Node, Method, Event). The deck notes self-funded work with academia to close a technical gap, and an automated-line laboratory.',
      },
    ],
    photos: [
      { src: '/images/research/figure-opcua-robot-gateway.jpg', alt: { zh: '機械手臂 OPC UA 閘道架構圖', en: 'Architecture of the robot OPC UA gateway' } },
      { src: '/images/research/photo-robot-fanuc.jpg', alt: { zh: 'FANUC 機械手臂', en: 'FANUC robot arm' } },
      { src: '/images/research/photo-robot-delta.jpg', alt: { zh: 'Delta 機械手臂', en: 'Delta robot arm' } },
      { src: '/images/research/photo-robot-epson.png', alt: { zh: 'EPSON 機械手臂', en: 'Epson robot arm' } },
      { src: '/images/research/photo-robot-lab.jpg', alt: { zh: '自動化產線實驗室現場', en: 'Automated-line laboratory' } },
    ],
  },
  {
    id: 'diecast',
    title: {
      zh: '自行車踏板壓鑄 AI 品質優化',
      en: 'AI quality optimization for bicycle-pedal die casting',
    },
    paragraphs: [
      {
        zh: '台中自行車產業的踏板壓鑄，壓力與參數不好設，品質不穩。簡報寫八成主因為不飽模及裂縫，需人工全檢。於設備加裝壓力、溫度感測器，並擷取 PLC（射出後退時間、空打位置、高速位置、低速開度、高速開度、增壓開度），收集 1,296 件、約 1,142 萬筆製程參數。',
        en: 'Pedal die casting in Taichung’s bicycle industry was hard to set and unstable. The deck says about 80% of the main defects were short shots and cracks, and every piece was inspected by hand. Pressure and temperature sensors plus PLC tags (injection return time, idle position, high-speed position, low-speed opening, high-speed opening, intensification opening) covered 1,296 pieces and about 11.42 million process records.',
      },
      {
        zh: '以隨機森林訓練壓鑄品質即時預測系統，準確率 80%。品檢人員檢測負載由 80 秒降到 40 秒（減少 50%），並減少漏檢。',
        en: 'A random-forest model drove a real-time quality prediction system at 80% accuracy. Inspector load fell from 80 seconds to 40 seconds (50%), with fewer misses.',
      },
    ],
    photos: [
      { src: '/images/research/figure-diecast-pressure-sensor.jpg', alt: { zh: '踏板壓鑄壓力感測器擷取位置', en: 'Pressure-sensor location on the pedal die-casting machine' } },
      { src: '/images/research/figure-diecast-temperature-plc.jpg', alt: { zh: '溫度感測與 PLC 資料擷取', en: 'Temperature sensing and PLC acquisition' } },
      { src: '/images/research/figure-diecast-ai-dashboard.jpg', alt: { zh: '壓鑄品質即時 AI 預測系統畫面', en: 'Real-time AI quality dashboard for die casting' } },
      { src: '/images/research/photo-diecast-quality-samples.jpg', alt: { zh: '壓鑄品質樣品', en: 'Die-cast quality samples' } },
    ],
  },
];

export const partners: Photo[] = [
  { src: '/images/logos/logo-itri.png', alt: { zh: '工業技術研究院標誌', en: 'Industrial Technology Research Institute logo' } },
  { src: '/images/logos/logo-iii.png', alt: { zh: '資訊工業策進會標誌', en: 'Institute for Information Industry logo' } },
  { src: '/images/logos/logo-mirdc.png', alt: { zh: '金屬工業研究發展中心標誌', en: 'Metal Industries Research & Development Centre logo' } },
  { src: '/images/logos/logo-moea-idb.png', alt: { zh: '經濟部工業局五十週年標誌', en: 'Industrial Development Bureau 50th-anniversary mark' } },
];

export const sidePhotos: Photo[] = [
  {
    src: '/images/industry/figure-pdss-annual-revenue.jpg',
    alt: {
      zh: '數位孿生品質決策支援系統：單年度千萬民收，今年達 1,826 萬（設備預診、品質溯因、資服、瑕疵檢測）',
      en: 'Digital-twin production decision support: non-government revenue in the tens of millions in a single year, NT$18.26 million this year',
    },
  },
  {
    src: '/images/industry/news-photo-usi-or-partner.jpg',
    alt: { zh: '環鴻科技智慧製造相關合作照片', en: 'Photo related to USI smart manufacturing' },
  },
  {
    src: '/images/industry/event-group-photo.jpg',
    alt: { zh: '業界成果場合團體照', en: 'Group photo from an industry-results event' },
  },
];

export const visits: Photo[] = Array.from({ length: 15 }, (_, i) => {
  const n = String(i + 1).padStart(2, '0');
  return {
    src: `/images/industry/factory-visit-${n}.jpg`,
    alt: {
      zh: `智慧製造專家診斷與輔導訪視 ${i + 1}/15（訪談 30 家企業）`,
      en: `Smart-manufacturing diagnostic visit ${i + 1} of 15 (30 companies interviewed)`,
    },
  };
});

export const visitNote: L = {
  zh: '智慧製造專家診斷訪談 30 家企業，並輔導大中部地區自行車產業及金屬加工業者導入智慧製造，擔任多家企業的數位轉型顧問。',
  en: 'Diagnostic interviews with 30 companies, plus advisory work helping bicycle and metal-working firms in greater central Taiwan adopt smart manufacturing, as a digital-transformation consultant to several of them.',
};
