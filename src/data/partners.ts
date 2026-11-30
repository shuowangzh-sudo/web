import type { Locale } from '../i18n/config';

export interface PartnerItem {
  id: string;
  category: 'academic' | 'enterprise';
  logoUrl: string;
  /** True when the transparent PNG contains white text that must be inverted/tinted dark on pure white cards */
  isWhiteTextPng?: boolean;
  name: Record<Locale, string>;
  subtitle: Record<Locale, string>;
}

/**
 * Representative Strategic Partner Institutions & Enterprises
 * Add or update partner entries here; images live in public/images/partners/.
 */
export const PARTNERS: PartnerItem[] = [
  // Academic & Research Laboratories
  {
    id: 'zju',
    category: 'academic',
    logoUrl: '/images/partners/zju.jpg',
    name: {
      en: 'Zhejiang University',
      fr: 'Université du Zhejiang',
      zh: '浙江大学',
    },
    subtitle: {
      en: 'C9 League Research University',
      fr: 'Université de recherche (Ligue C9)',
      zh: '双一流 / C9 联盟研究型高校',
    },
  },
  {
    id: 'zhejiang-lab',
    category: 'academic',
    logoUrl: '/images/partners/zhejiang-lab.jpg',
    name: {
      en: 'Zhejiang Lab',
      fr: 'Zhejiang Lab',
      zh: '之江实验室',
    },
    subtitle: {
      en: 'Intelligent Computing & AI Lab',
      fr: 'Laboratoire d’IA et calcul intelligent',
      zh: '智能计算与人工智能前沿实验室',
    },
  },
  {
    id: 'donghai-lab',
    category: 'academic',
    logoUrl: '/images/partners/donghai-lab.png',
    name: {
      en: 'Donghai Laboratory',
      fr: 'Laboratoire Donghai',
      zh: '东海实验室',
    },
    subtitle: {
      en: 'Marine Science & Ocean Engineering Lab',
      fr: 'Sciences marines et ingénierie océanique',
      zh: '海洋科技与智慧海洋重点实验室',
    },
  },
  {
    id: 'zjut',
    category: 'academic',
    logoUrl: '/images/partners/zjut.png',
    isWhiteTextPng: true,
    name: {
      en: 'Zhejiang University of Technology',
      fr: 'Université de technologie du Zhejiang',
      zh: '浙江工业大学',
    },
    subtitle: {
      en: 'Chemical Engineering, Materials & Smart Mfg.',
      fr: 'Génie chimique, matériaux et industrie',
      zh: '化工材料与先进制造重点研究型高校',
    },
  },

  // High-Tech Enterprises & Industry Leaders
  {
    id: 'cetc',
    category: 'enterprise',
    logoUrl: '/images/partners/cetc.jpg',
    name: {
      en: 'CETC',
      fr: 'CETC',
      zh: '中国电科',
    },
    subtitle: {
      en: 'Electronics & Information Technology',
      fr: 'Électronique et technologies de l’information',
      zh: '电子信息与网信科技领军集团',
    },
  },
  {
    id: 'hisun',
    category: 'enterprise',
    logoUrl: '/images/partners/hisun.jpg',
    name: {
      en: 'Hisun Pharmaceutical',
      fr: 'Hisun Pharmaceutical',
      zh: '海正药业',
    },
    subtitle: {
      en: 'Biopharmaceutical R&D Leader',
      fr: 'Leader R&D biopharmaceutique',
      zh: '创新药与生物医药研发领军企业',
    },
  },
  {
    id: 'minsheng',
    category: 'enterprise',
    logoUrl: '/images/partners/minsheng.jpg',
    name: {
      en: 'Minsheng Pharma',
      fr: 'Minsheng Pharma',
      zh: '民生药业',
    },
    subtitle: {
      en: 'Pharmaceuticals & Life Sciences',
      fr: 'Pharmacie et sciences de la vie',
      zh: '百年医药与生命健康产业集团',
    },
  },
  {
    id: 'chilwee',
    category: 'enterprise',
    logoUrl: '/images/partners/chilwee.jpg',
    name: {
      en: 'Chilwee Group',
      fr: 'Groupe Chilwee',
      zh: '超威集团',
    },
    subtitle: {
      en: 'New Energy & Battery Innovation',
      fr: 'Nouvelles énergies et stockage',
      zh: '新能源与先进电池技术集团',
    },
  },
  {
    id: 'goldwind',
    category: 'enterprise',
    logoUrl: '/images/partners/goldwind.jpg',
    name: {
      en: 'Goldwind',
      fr: 'Goldwind',
      zh: '金风科技',
    },
    subtitle: {
      en: 'Global Clean Energy & Wind Tech',
      fr: 'Énergie éolienne et technologies propres',
      zh: '全球清洁能源与风电技术领军企业',
    },
  },
  {
    id: 'windey',
    category: 'enterprise',
    logoUrl: '/images/partners/windey.jpg',
    name: {
      en: 'Windey Energy',
      fr: 'Windey Energy',
      zh: '运达风电',
    },
    subtitle: {
      en: 'Wind Power & Renewable Systems',
      fr: 'Systèmes éoliens et énergies renouvelables',
      zh: '新能源装备与风电研发上市企业',
    },
  },
  {
    id: 'fpi',
    category: 'enterprise',
    logoUrl: '/images/partners/fpi.jpg',
    name: {
      en: 'FPI (Focused Photonics)',
      fr: 'FPI (Focused Photonics)',
      zh: '聚光科技',
    },
    subtitle: {
      en: 'Precision Instruments & Photonics',
      fr: 'Instrumentation de précision et photonique',
      zh: '高端分析仪器与光电监测龙头',
    },
  },
  {
    id: 'crystal-optech',
    category: 'enterprise',
    logoUrl: '/images/partners/crystal-optech.jpg',
    name: {
      en: 'Crystal-Optech',
      fr: 'Crystal-Optech',
      zh: '水晶光电',
    },
    subtitle: {
      en: 'Optoelectronics & Optical Components',
      fr: 'Optoélectronique et composants optiques',
      zh: '精密光电薄膜与光学元器件领军企业',
    },
  },
  {
    id: 'xio-lift',
    category: 'enterprise',
    logoUrl: '/images/partners/xio-lift.png',
    name: {
      en: 'XIO Lift',
      fr: 'XIO Lift',
      zh: '西奥电梯',
    },
    subtitle: {
      en: 'Smart Manufacturing & Industrial Robotics',
      fr: 'Industrie intelligente et automatisation',
      zh: '高端智能制造与电梯研发基地',
    },
  },
  {
    id: 'nice-group',
    category: 'enterprise',
    logoUrl: '/images/partners/nice-group.jpg',
    name: {
      en: 'Nice Group',
      fr: 'Nice Group',
      zh: '纳爱斯集团',
    },
    subtitle: {
      en: 'Green Chemistry & Consumer Biotech',
      fr: 'Chimie verte et biotechnologies',
      zh: '绿色日化与生态科技领军集团',
    },
  },
  {
    id: 'nhu',
    category: 'enterprise',
    logoUrl: '/images/partners/nhu.png',
    name: {
      en: 'Zhejiang NHU Co., Ltd.',
      fr: 'Zhejiang NHU Co., Ltd.',
      zh: '浙江新和成股份',
    },
    subtitle: {
      en: 'Fine Chemicals, Nutrition & New Materials',
      fr: 'Chimie fine, nutrition et nouveaux matériaux',
      zh: '精细化工、营养品与新材料领军上市企业',
    },
  },
  {
    id: 'zheshang',
    category: 'enterprise',
    logoUrl: '/images/partners/zheshang.jpg',
    name: {
      en: 'Zheshang Securities',
      fr: 'Zheshang Securities',
      zh: '浙商证券',
    },
    subtitle: {
      en: 'Capital Markets & FinTech',
      fr: 'Marchés de capitaux et FinTech',
      zh: '金融科技与资本市场综合服务机构',
    },
  },
];
