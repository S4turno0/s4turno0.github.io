import type { L, Photo } from './types';

export interface Paper {
  tag: L;
  citation: string;
  detail: L;
  href?: string;
}

/**
 * Five SCI papers and five conference papers, in the deck’s order.
 * Impact factors are the figures printed on the slides.
 * Paper 3’s DOI is copied as printed (the string looks irregular).
 * Paper 5 follows content.md’s cleaned reading of the slide, which had
 * obvious typos (Wanq, digiral). Confirm against the journal PDF before citing.
 */
export const sciPapers: Paper[] = [
  {
    tag: { zh: 'SCI　Q2', en: 'SCI · Q2' },
    citation:
      'Wang, H. Y., Tsung, C. K., Hung, C. H., & Chen, C. H. (2022). Designing the rule classification with oversampling approach with high accuracy for imbalanced data in semiconductor production lines. Multimedia Tools and Applications, 81(25), 36437–36452.',
    detail: { zh: '2022 Journal Impact Factor (JIF)：3.6', en: '2022 Journal Impact Factor (JIF): 3.6' },
  },
  {
    tag: { zh: 'SCI　Q2', en: 'SCI · Q2' },
    citation:
      'Hsiao-Yu Wang, Ching-Hua Hung, Cheng-Hui Chen (2024). Evaluating Service Life of Metal Processing Machinery: An Intelligent Monitoring Perspective. Mobile Networks and Applications.',
    detail: { zh: '2024 Journal Impact Factor (JIF)：2.0', en: '2024 Journal Impact Factor (JIF): 2.0' },
  },
  {
    tag: { zh: 'SCI　Q3', en: 'SCI · Q3' },
    citation:
      'C.-H. Chen, W.-H. Kuo, and H.-Y. Wang, “Private 5G and AIoT in Smart Agriculture: A Case Study of Black Fungus Cultivation,” Electronics, 2025.',
    detail: {
      zh: '2025 Impact Factor：2.9。DOI 依簡報原文：https://doi.org/10.3390/electronics-3800135',
      en: '2025 Impact Factor: 2.9. DOI as printed on the slide: https://doi.org/10.3390/electronics-3800135',
    },
    href: 'https://doi.org/10.3390/electronics-3800135',
  },
  {
    tag: { zh: 'SCI　Q2', en: 'SCI · Q2' },
    citation:
      'Hsiao-Yu Wang, Ching-Hua Hung, Cheng-Hui Chen (2025). An Anomaly Detection Mechanism Based on Multiscale Frequency Features for Transient Signals. Mobile Networks and Applications (2025/10/15 Accepted).',
    detail: { zh: '2024 Journal Impact Factor (JIF)：2.0。簡報標為 2025/10/15 接受。', en: '2024 Journal Impact Factor (JIF): 2.0. The deck marks it accepted on 15 October 2025.' },
  },
  {
    tag: { zh: 'SCI　Q3', en: 'SCI · Q3' },
    citation:
      'C.-K. Tsung, C.-H. Chen, and H.-Y. Wang, “Power-aware state recognition for digital twins: Non-intrusive industrial monitoring of solder paste printers,” Electronics, vol. 15, no. 15, Art. no. 3430, 2026, doi: 10.3390/electronics15153430.',
    detail: {
      zh: '簡報此條有明顯拼字，著錄依可辨識的題名與 DOI 整理。作者姓氏在簡報中曾作 Wanq。',
      en: 'The slide text for this item has clear typos. The citation follows the readable title and DOI. The deck once spelled the surname Wanq.',
    },
    href: 'https://doi.org/10.3390/electronics15153430',
  },
];

export const conferencePapers: Paper[] = [
  {
    tag: { zh: '會議', en: 'Conference' },
    citation:
      'H.-Y. Wang and C.-K. Tsung, “Scalable data-storage framework for smart manufacturing,” in Proc. Int. Conf. Frontier Computing, Singapore: Springer, 2018.',
    detail: { zh: 'Frontier Computing，Springer，2018。', en: 'Frontier Computing, Springer, 2018.' },
  },
  {
    tag: { zh: '會議　Best Award', en: 'Conference · Best Award' },
    citation:
      'H.-Y. Wang, C.-K. Tsung, C.-H. Hung, and C.-H. Chen, “Design and implementation of a pre-diagnosis framework for diagnosing robotic arms,” in Proc. Conf. Applications of Innovation & Invention, 2021.',
    detail: { zh: '獲 Best Award。', en: 'Best Award.' },
  },
  {
    tag: { zh: '會議', en: 'Conference' },
    citation:
      'H.-Y. Wang, Y.-H. Chiang, C.-Y. Chen, and Y.-S. Hon, “Acoustic emission signal analysis for stamping machine condition monitoring and fault diagnosis,” in Frontier Computing. FC 2020, J.-W. Chang, N. Yen, and J.-C. Hung, Eds. Lecture Notes in Electrical Engineering, vol. 747, Singapore: Springer, 2021, doi: 10.1007/978-981-16-0115-6_16.',
    detail: { zh: 'Lecture Notes in Electrical Engineering, vol. 747。', en: 'Lecture Notes in Electrical Engineering, vol. 747.' },
    href: 'https://doi.org/10.1007/978-981-16-0115-6_16',
  },
  {
    tag: { zh: '會議', en: 'Conference' },
    citation:
      'C.-H. Chen, H.-C. Hong, Y.-S. Hong, H. Y. Wang and S.-S. Yu, “Pipeline Manager: A Flexible Semi-Automatic Dataflow Analysis Framework,” 2021 IEEE/ACIS 22nd International Conference on Software Engineering, Artificial Intelligence, Networking and Parallel/Distributed Computing (SNPD), Taichung, Taiwan, 2021, pp. 174–176, doi: 10.1109/SNPD51163.2021.9704972.',
    detail: { zh: 'IEEE/ACIS SNPD 2021，台中，頁 174–176。', en: 'IEEE/ACIS SNPD 2021, Taichung, pp. 174–176.' },
    href: 'https://doi.org/10.1109/SNPD51163.2021.9704972',
  },
  {
    tag: { zh: '會議　Best Paper Award', en: 'Conference · Best Paper Award' },
    citation:
      'H.-Y. Wang and C.-H. Hung, “Complex industrial machinery health diagnosis challenges and strategies,” in Smart Grid and Internet of Things. SGIoT 2023, D.-J. Deng and J.-C. Chen, Eds. Lecture Notes of the Institute for Computer Sciences, Social Informatics and Telecommunications Engineering, vol. 557, Cham: Springer, 2024.',
    detail: { zh: 'SGIoT 2023，Springer，2024。獲 Best Paper Award。', en: 'SGIoT 2023, Springer, 2024. Best Paper Award.' },
  },
];

export const publicationNote: L = {
  zh: '簡報列出 5 篇 SCI 與 5 篇會議論文，未附完整著作目錄，也未聲明是否為通訊作者。JIF 為投影片所載當年度數字。',
  en: 'The deck lists five SCI papers and five conference papers. It does not give a full bibliography or say who the corresponding author is. Impact factors are the yearly figures printed on the slides.',
};

export interface Patent {
  title: L;
  region: L;
  number: string;
  period: string;
  inventors: string;
  assignee: L;
}

export const patentNote: L = {
  zh: '來源是投影片「專利申請表」，共 6 件，全部標為發明專利。號碼多為公開號形式。簡報沒有標示已核准或公告。第一列名稱在截圖上疑有截斷，下表依整理稿的完整名稱。',
  en: 'Source: the slide titled as a patent-application table, six invention filings. Most numbers are publication-style. The deck does not mark them as granted. The first title looks truncated in the screenshot; the name below follows the edited transcript.',
};

export const patents: Patent[] = [
  {
    title: {
      zh: '診斷模型的自動優化方法及自動優化系統',
      en: 'Method and system for automatic optimization of a diagnostic model',
    },
    region: { zh: 'Taiwan', en: 'Taiwan' },
    number: 'TW202312042A',
    period: '202109–204108',
    inventors: '賴奇易、陳承輝、王孝裕、洪懷哲',
    assignee: { zh: '資策會', en: 'Institute for Information Industry' },
  },
  {
    title: {
      zh: '沖壓品質檢測系統及沖壓品質檢測方法',
      en: 'Stamping-quality inspection system and method',
    },
    region: { zh: '台灣', en: 'Taiwan' },
    number: 'TW202221624A',
    period: '202011–204010',
    inventors: '王秉豐、許群昇、王孝裕、陳志源',
    assignee: { zh: '資策會', en: 'Institute for Information Industry' },
  },
  {
    title: {
      zh: '診斷模型的自动优化方法及自动优化系统',
      en: 'Method and system for automatic optimization of a diagnostic model (simplified-Chinese filing)',
    },
    region: { zh: '中國大陸', en: 'Mainland China' },
    number: 'CN115775037A',
    period: '202206–204405',
    inventors: '賴奇易、陳承輝、王孝裕、洪懷哲',
    assignee: { zh: '資策會', en: 'Institute for Information Industry' },
  },
  {
    title: {
      zh: '用於評估振動設備的運作狀態的裝置及方法',
      en: 'Apparatus and method for evaluating the operating state of vibrating equipment',
    },
    region: { zh: '中華民國', en: 'Republic of China' },
    number: 'TW202217244A',
    period: '202010–204009',
    inventors: '賴奇易、王孝裕、陳承輝',
    assignee: { zh: '資策會', en: 'Institute for Information Industry' },
  },
  {
    title: {
      zh: '多軸機器手臂及其調整方法',
      en: 'Multi-axis robot arm and its adjustment method',
    },
    region: { zh: '台灣', en: 'Taiwan' },
    number: 'TW201821914A',
    period: '201612–203611',
    inventors: '邱宏昇、王孝裕、高虹安、楊豐軒、張曉珍',
    assignee: { zh: '資策會', en: 'Institute for Information Industry' },
  },
  {
    title: {
      zh: '結合身份辨識功能與個人裝置之健身課程導引系統',
      en: 'Fitness-course guidance system combining identity recognition with a personal device',
    },
    region: { zh: '台灣', en: 'Taiwan' },
    number: 'TW201325661A',
    period: '201111–203110',
    inventors: '蘇哲維、王孝裕、陳維隆',
    assignee: { zh: '自行車中心', en: 'Bicycle Center' },
  },
];

export const patentFigure: Photo = {
  src: '/images/research/table-patents.jpg',
  alt: {
    zh: '專利申請表截圖（6 件發明專利）',
    en: 'Screenshot of the patent-application table (six invention filings)',
  },
};
