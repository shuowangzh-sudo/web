import type { Locale } from '../i18n/config';

export interface CaseStudySlot {
  id: string;
  slotCode: string;
  status: 'placeholder' | 'published';
  discipline: Record<Locale, string>;
  scholarProfile: Record<Locale, string>;
  hostPlatform: Record<Locale, string>;
  outcome: Record<Locale, string>;
}

/**
 * Structured Case Study Placeholders
 * Fill in anonymized scholar placements here and switch `status` to 'published'
 * when your real cases are ready.
 */
export const CASE_STUDIES: CaseStudySlot[] = [
  {
    id: 'case-01',
    slotCode: 'CASE 01',
    status: 'placeholder',
    discipline: {
      en: '[Discipline — e.g., AI & Semiconductors]',
      fr: '[Discipline — ex. IA & Semi-conducteurs]',
      zh: '[待填学科 — 例：人工智能 / 集成电路]',
    },
    scholarProfile: {
      en: '[Scholar Background — e.g., Senior Researcher / PhD from European University, 8+ yrs R&D]',
      fr: '[Profil du chercheur — ex. Chercheur senior / Doctorat université européenne, 8+ ans R&D]',
      zh: '[待填专家背景 — 例：欧洲知名高校博士 / 资深研发专家，8年以上科研经验]',
    },
    hostPlatform: {
      en: '[Host Institution — e.g., Provincial Key Lab / Listed Tech Enterprise in Hangzhou]',
      fr: '[Institution d’accueil — ex. Laboratoire clé provincial / Entreprise tech à Hangzhou]',
      zh: '[待填落地依托单位 — 例：杭州某重点实验室 / 高新上市企业]',
    },
    outcome: {
      en: '[Grant & Placement Result — e.g., Approved for Provincial Talent Program + Research Startup Funding]',
      fr: '[Résultat & Financement — ex. Lauréat d’un programme provincial + fonds de démarrage]',
      zh: '[待填获批成果 — 例：获批省级高层次人才项目 + 科研启动经费与安家支持]',
    },
  },
  {
    id: 'case-02',
    slotCode: 'CASE 02',
    status: 'placeholder',
    discipline: {
      en: '[Discipline — e.g., Biomedicine & Life Sciences]',
      fr: '[Discipline — ex. Biomédecine & Sciences de la vie]',
      zh: '[待填学科 — 例：生物医药 / 生命科学]',
    },
    scholarProfile: {
      en: '[Scholar Background — e.g., Associate Professor / Principal Scientist from North America]',
      fr: '[Profil du chercheur — ex. Professeur associé / Chercheur principal en Amérique du Nord]',
      zh: '[待填专家背景 — 例：北美高校副教授 / 药企首席科学家]',
    },
    hostPlatform: {
      en: '[Host Institution — e.g., Leading Research University / Biopharma R&D Center]',
      fr: '[Institution d’accueil — ex. Université de recherche / Centre R&D biopharmaceutique]',
      zh: '[待填落地依托单位 — 例：长三角重点高校 / 创新药研发中心]',
    },
    outcome: {
      en: '[Grant & Placement Result — e.g., National-Level Talent Grant + Full-Time Faculty Appointment]',
      fr: '[Résultat & Financement — ex. Bourse nationale de talents + poste permanent]',
      zh: '[待填获批成果 — 例：获批国家级人才计划 + 全职特聘教授岗位]',
    },
  },
  {
    id: 'case-03',
    slotCode: 'CASE 03',
    status: 'placeholder',
    discipline: {
      en: '[Discipline — e.g., New Energy & Advanced Materials]',
      fr: '[Discipline — ex. Nouvelles énergies & Matériaux avancés]',
      zh: '[待填学科 — 例：新能源 / 先进材料]',
    },
    scholarProfile: {
      en: '[Scholar Background — e.g., PhD with 5+ yrs post-PhD R&D / Chief Engineer from Europe or Asia-Pacific]',
      fr: '[Profil du chercheur — ex. Doctorat avec 5+ ans d’expérience post-doctorale / Ingénieur en chef Europe ou Asie-Pacifique]',
      zh: '[待填专家背景 — 例：海外名校博士毕业 5 年以上 / 资深研发首席工程师]',
    },
    hostPlatform: {
      en: '[Host Institution — e.g., Industrial R&D Institute (Flexible / Joint Appointment)]',
      fr: '[Institution d’accueil — ex. Institut R&D industriel (Collaboration flexible)]',
      zh: '[待填落地依托单位 — 例：产业研究院（柔性合作 / 联合研发）]',
    },
    outcome: {
      en: '[Grant & Placement Result — e.g., Municipal Talent Title + Joint Lab Funding Support]',
      fr: '[Résultat & Financement — ex. Titre municipal de talent + financement de laboratoire conjoint]',
      zh: '[待填获批成果 — 例：获批市级领军人才项目 + 联合实验室专项资助]',
    },
  },
];
