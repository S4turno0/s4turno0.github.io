import type { L } from './types';

export const education: {
  degree: L;
  school: L;
  dept: L;
  start: string;
  end: string;
}[] = [
  {
    degree: { zh: '博士', en: 'Ph.D.' },
    school: { zh: '陽明交通大學', en: 'Yang Ming Chiao Tung University' },
    dept: { zh: '機械工程系', en: 'Department of Mechanical Engineering' },
    start: '2016/09',
    end: '2025/07',
  },
  {
    degree: { zh: '碩士', en: 'M.S.' },
    school: { zh: '逢甲大學', en: 'Feng Chia University' },
    dept: { zh: '科技管理研究所（專利、專案）', en: 'Graduate Institute of Technology Management (patents and projects)' },
    start: '2005/09',
    end: '2007/06',
  },
  {
    degree: { zh: '二技', en: 'Two-year bachelor of technology' },
    school: { zh: '國立虎尾科技大學', en: 'National Formosa University' },
    dept: { zh: '自動化控制系', en: 'Department of Automation Engineering' },
    start: '2000/09',
    end: '2002/06',
  },
  {
    degree: { zh: '二專', en: 'Two-year junior college' },
    school: { zh: '國立虎尾科技大學', en: 'National Formosa University' },
    dept: { zh: '機械設計系', en: 'Department of Mechanical Design' },
    start: '1998/09',
    end: '2000/09',
  },
];

/** Slide 3 notes. The deck marks these as illustrative, not full CV lines. */
export const studyNotes: L[] = [
  {
    zh: '虎尾設計系：模具設計與模流分析（最佳專題獎）；產學合作：鋐光實業鍛造件 CAE 分析。',
    en: 'Huwei design program: mold design and mold-flow analysis (best project award); industry collaboration: CAE analysis of forgings for Hongkuang Industrial.',
  },
  {
    zh: '虎尾二技：多項產學合作，內容為感測器及控制訊號擷取。',
    en: 'Huwei two-year bachelor’s program: several industry collaborations on sensors and control-signal acquisition.',
  },
  {
    zh: '科技管理：簡報僅列標題，沒有進一步條目。',
    en: 'Technology management: the deck lists the heading only, with no further entries.',
  },
  {
    zh: '交通大學博士班論文；資策會多項大型計畫。',
    en: 'Doctoral dissertation at Chiao Tung University; several large projects at the Institute for Information Industry.',
  },
];

export interface Role {
  org: L | null;
  technical: L | null;
  managerial: L | null;
  dates: string;
}

/**
 * Résumé table, in the deck’s order. Blank organization cells mean the
 * Institute for Information Industry row continues; titles changed over time.
 * 「智慧智造」 is the wording printed on the Inventec line.
 */
export const experience: Role[] = [
  {
    org: { zh: '國立雲林科技大學電機工程系', en: 'Department of Electrical Engineering, NYUST' },
    technical: { zh: '助理教授', en: 'Assistant Professor' },
    managerial: null,
    dates: '2026/08–迄今',
  },
  {
    org: { zh: '僑光科技大學機械系', en: 'Department of Mechanical Engineering, Overseas Chinese University' },
    technical: { zh: '專技副教授', en: 'Specialist associate professor' },
    managerial: null,
    dates: '2024/08–2026/07',
  },
  {
    org: { zh: '英業達智慧智造事業處', en: 'Inventec, Intelligent Manufacturing Business Unit' },
    technical: { zh: '研發工程師', en: 'R&D engineer' },
    managerial: { zh: '技術經理', en: 'Technical manager' },
    dates: '2023/06–2024/08',
  },
  {
    org: {
      zh: '資策會地方創生服務處（現改名為數位轉型院）',
      en: 'Institute for Information Industry, Regional Revitalization Service Division (since renamed the Digital Transformation Institute)',
    },
    technical: { zh: '資深工程師', en: 'Senior engineer' },
    managerial: { zh: '主任', en: 'Director' },
    dates: '2020/12/10–2023/06',
  },
  {
    org: null,
    technical: { zh: '資深分析師', en: 'Senior analyst' },
    managerial: { zh: '組長', en: 'Section chief' },
    dates: '2020/06/15',
  },
  {
    org: null,
    technical: { zh: '正分析師', en: 'Analyst' },
    managerial: { zh: '組長', en: 'Section chief' },
    dates: '2017/07/01',
  },
  {
    org: null,
    technical: { zh: '分析師', en: 'Analyst' },
    managerial: { zh: '組長', en: 'Section chief' },
    dates: '2016/04/16',
  },
  {
    org: null,
    technical: { zh: '分析師', en: 'Analyst' },
    managerial: { zh: '業務經理', en: 'Business manager' },
    dates: '2015/10/15',
  },
  {
    org: null,
    technical: { zh: '分析師', en: 'Analyst' },
    managerial: { zh: '業務經理', en: 'Business manager' },
    dates: '2014/08/04',
  },
  {
    org: { zh: '鞋技中心', en: 'Shoe Technology Center' },
    technical: null,
    managerial: { zh: '副理', en: 'Deputy manager' },
    dates: '2013/08',
  },
  {
    org: { zh: '自行車中心', en: 'Bicycle Center' },
    technical: null,
    managerial: { zh: '專案經理', en: 'Project manager' },
    dates: '2011/08',
  },
  {
    org: { zh: '機器人協會', en: 'Robotics Association' },
    technical: null,
    managerial: { zh: '工程師', en: 'Engineer' },
    dates: '2007/08',
  },
];

export const experienceNote: L = {
  zh: '簡歷表累計 15 年工作年資。資策會列於同一單位之下，職稱多次調整；單位欄空白的列，簡報未再寫單位名，承接上一列的資策會地方創生服務處。日期為表上的生效日或區間。',
  en: 'The résumé table totals fifteen years of work. Institute for Information Industry titles are listed under one organization and change over time. Rows with a blank organization cell do not rename the unit; they continue the Regional Revitalization Service Division above them. Dates are the effective dates or ranges printed in the table.',
};
