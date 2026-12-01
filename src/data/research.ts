import type { L, Photo } from './types';

export const themes: { title: L; body: L }[] = [
  {
    title: { zh: 'AI 智慧製造', en: 'AI for smart manufacturing' },
    body: {
      zh: '以半導體與自行車等真實產線的品質、設備健康與製程診斷為對象。',
      en: 'Quality, equipment health, and process diagnosis on real lines, including semiconductors and bicycles.',
    },
  },
  {
    title: { zh: '感測與控制', en: 'Sensing and control' },
    body: {
      zh: '高頻感測、PLC 與機台訊號擷取，以及機電系統的狀態監控。',
      en: 'High-frequency sensing, PLC and machine-signal acquisition, and condition monitoring of electromechanical systems.',
    },
  },
  {
    title: { zh: '邊緣運算', en: 'Edge computing' },
    body: {
      zh: '在產線端做 AI 邊緣決策與控制，而不是只把資料送到遠端再判讀。',
      en: 'AI decision and control at the line, rather than only shipping data offsite for later judgment.',
    },
  },
  {
    title: { zh: '永續機電', en: 'Sustainable electromechanical systems' },
    body: {
      zh: '把機電控制與能源、製程效率放在同一條研究軸上。',
      en: 'Electromechanical control studied together with energy use and process efficiency.',
    },
  },
];

export const axes: L[] = [
  { zh: '設備健康監測', en: 'Equipment health monitoring' },
  { zh: '異常預測', en: 'Anomaly prediction' },
  { zh: '資料不平衡下的品質預測', en: 'Quality prediction under imbalanced data' },
  { zh: 'AI 邊緣決策控制', en: 'AI edge decision and control' },
];

export const methods: { title: L; body: L }[] = [
  {
    title: {
      zh: '高準確率過採樣規則分類法（High-Accuracy ORC）',
      en: 'High-Accuracy ORC (Oversampling and Rule-based Classification)',
    },
    body: {
      zh: '針對不平衡資料的品質預測，提出 Oversampling and Rule-based Classification，並做稀疏樣本的損失函數修正。',
      en: 'For quality prediction on imbalanced data: oversampling and rule-based classification, with a loss-function correction for sparse samples.',
    },
  },
  {
    title: {
      zh: '多尺度頻率特徵異常檢測',
      en: 'Anomaly detection from multiscale frequency features',
    },
    body: {
      zh: '以多尺度頻率特徵偵測暫態訊號中的異常，用於設備狀態判讀。',
      en: 'Detects anomalies in transient signals from multiscale frequency features, for equipment-state judgment.',
    },
  },
];

export const fieldData: L = {
  zh: '場域資料來自半導體與自行車產業。簡報記載 1,142 萬筆高頻感測資料（演算約 11,421,000 筆），缺陷率低於 0.25%。壓鑄備註中的同一量級：2021 年 9 月 30 日 8:45–20:30，約 705 分鐘、每秒約 270 筆、共 1,296 件（其中 29 件不良）。',
  en: 'Field data come from the semiconductor and bicycle industries. The deck records 11.42 million high-frequency sensor readings (the stated product is about 11,421,000), with a defect rate below 0.25%. A die-casting note of the same order: 30 September, 08:45–20:30, about 705 minutes at about 270 readings per second, 1,296 pieces of which 29 were defective.',
};

export const dissertation = {
  kicker: { zh: '博士論文', en: 'Doctoral dissertation' } satisfies L,
  title:
    'High-Accuracy ORC (Oversampling and Rule-based Classification) with Imbalanced Data for Quality Prediction in the Electronics Industry',
};

export const topicsFigure: Photo = {
  src: '/images/research/figure-research-topics-and-areas.jpg',
  alt: {
    zh: '論文領域與產業分布圖（Research Topics and Application Areas）',
    en: 'Figure of research topics and application areas',
  },
};
