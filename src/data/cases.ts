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
 * Representative Anonymized Scholar Placements (Strictly De-identified)
 */
export const CASE_STUDIES: CaseStudySlot[] = [
  {
    id: 'case-01',
    slotCode: 'CASE 01',
    status: 'published',
    discipline: {
      en: 'Materials Science & Surface Engineering',
      fr: 'Science des matériaux & Ingénierie de surface',
      zh: '材料科学与表面工程',
    },
    scholarProfile: {
      en: 'PhD from a Top Canadian Research University (QS Top 200); Senior R&D Specialist at a Fortune 500 industrial engineering group focused on advanced manufacturing and surface engineering.',
      fr: 'Doctorat d’une grande université canadienne (QS Top 200) ; spécialiste R&D senior au sein d’un groupe industriel Fortune 500 en fabrication avancée et ingénierie de surface.',
      zh: '加拿大顶尖研究型高校（QS 前 200）博士；世界 500 强工业制造集团资深研发专家，长期深耕先进制造与表面工程领域。',
    },
    hostPlatform: {
      en: 'High-Tech Precision Alloy & Tooling Enterprise (Zhejiang)',
      fr: 'Entreprise high-tech d’alliages et d’outillage de précision (Zhejiang)',
      zh: '浙江某高新技术精密合金材料企业',
    },
    outcome: {
      en: 'National-Level High-Level Talent Program + Research Startup Funding & Settlement Support',
      fr: 'Programme national de talents de haut niveau + fonds de démarrage R&D et aide à l’installation',
      zh: '获批国家级高层次人才项目 + 科研启动经费与安家支持',
    },
  },
  {
    id: 'case-02',
    slotCode: 'CASE 02',
    status: 'published',
    discipline: {
      en: 'Mechanical Engineering & Powertrain Systems',
      fr: 'Génie mécanique & Systèmes de propulsion',
      zh: '机械工程与动力系统',
    },
    scholarProfile: {
      en: 'PhD from a U.S. Engineering University; 20+ years of academic and industrial R&D leadership in engine systems across Fortune 500 global power-equipment manufacturers.',
      fr: 'Doctorat d’une université d’ingénierie américaine ; plus de 20 ans d’expérience académique et R&D dans les moteurs au sein de groupes Fortune 500.',
      zh: '美国知名理工高校博士；拥有 20 余年动力与发动机系统研发经验，曾任多家世界 500 强动力装备企业核心技术专家。',
    },
    hostPlatform: {
      en: 'National "Little Giant" Specialized High-Tech Enterprise (Zhejiang)',
      fr: 'Entreprise high-tech labellisée « Petit Géant national » (Zhejiang)',
      zh: '浙江某国家级专精特新“小巨人”动力装备企业',
    },
    outcome: {
      en: 'National-Level High-Level Talent Program + Research Startup Funding & Settlement Support',
      fr: 'Programme national de talents de haut niveau + fonds de démarrage R&D et aide à l’installation',
      zh: '获批国家级高层次人才项目 + 科研启动经费与安家支持',
    },
  },
  {
    id: 'case-03',
    slotCode: 'CASE 03',
    status: 'published',
    discipline: {
      en: 'Permanent Magnet Motors & High-End Equipment',
      fr: 'Moteurs à aimants permanents & Équipements de pointe',
      zh: '永磁电机与高端装备制造',
    },
    scholarProfile: {
      en: 'Full Professor at a leading overseas university with 20+ years in specialty permanent-magnet motor R&D (robotics & eVTOL), 100+ international papers, and an authored English monograph.',
      fr: 'Professeur titulaire d’une université internationale ; plus de 20 ans en moteurs à aimants permanents (robotique & eVTOL), plus de 100 publications et un ouvrage de référence.',
      zh: '海外知名高校正教授；深耕特种永磁电机研发 20 余年（聚焦机器人与低空飞行器驱动），发表国际论文百余篇并出版英文学术专著。',
    },
    hostPlatform: {
      en: 'Advanced Magnetic Materials & Equipment Enterprise (Ningbo, Zhejiang)',
      fr: 'Entreprise de matériaux magnétiques et équipements de pointe (Ningbo, Zhejiang)',
      zh: '宁波某高端磁性材料与装备科技企业',
    },
    outcome: {
      en: 'National-Level High-Level Talent Program + Research Startup Funding & Settlement Support',
      fr: 'Programme national de talents de haut niveau + fonds de démarrage R&D et aide à l’installation',
      zh: '获批国家级高层次人才项目 + 科研启动经费与安家支持',
    },
  },
  {
    id: 'case-04',
    slotCode: 'CASE 04',
    status: 'published',
    discipline: {
      en: 'Electrical & Systems Engineering / Photonics',
      fr: 'Génie électrique, systèmes & Photonique',
      zh: '电气与系统工程 / 光学工程',
    },
    scholarProfile: {
      en: 'PhD from an Ivy League / QS Top 15 U.S. University; Senior Optical & Research Engineer across Fortune 500 global technology and advanced materials leaders.',
      fr: 'Doctorat d’une université américaine de l’Ivy League (QS Top 15) ; ingénieur optique et chercheur senior au sein de leaders technologiques Fortune 500.',
      zh: '美国常春藤名校（QS 前 15）博士；先后任职于多家世界 500 强科技与材料领军企业，担任光学及资深研发工程师。',
    },
    hostPlatform: {
      en: 'Publicly Listed Optoelectronics & Micro-Nano Tech Group (Suzhou)',
      fr: 'Groupe coté d’optoélectronique et micro-nanotechnologies (Suzhou)',
      zh: '苏州某光电与微纳制造上市科技集团',
    },
    outcome: {
      en: 'National-Level High-Level Talent Program + Research Startup Funding & Settlement Support',
      fr: 'Programme national de talents de haut niveau + fonds de démarrage R&D et aide à l’installation',
      zh: '获批国家级高层次人才项目 + 科研启动经费与安家支持',
    },
  },
  {
    id: 'case-05',
    slotCode: 'CASE 05',
    status: 'published',
    discipline: {
      en: 'Polymer Materials & Advanced Processing',
      fr: 'Matériaux polymères & Procédés industriels',
      zh: '高分子材料与加工科学',
    },
    scholarProfile: {
      en: 'PhD from a leading French research university; nearly 20 years of polymer R&D and extrusion industrialization experience, former EMEA Technical Head at global materials and cable leaders.',
      fr: 'Doctorat d’une grande université française ; près de 20 ans en R&D polymères et extrusion, ancien responsable technique EMEA chez des leaders mondiaux des matériaux.',
      zh: '法国知名研究型大学博士；近 20 年高分子材料研发与挤出工艺产业化经验，曾任国际材料及线缆领军企业 EMEA 区技术负责人与高级专家。',
    },
    hostPlatform: {
      en: 'Advanced Cable & Materials Subsidiary of a Fortune 500 Group (Zhejiang)',
      fr: 'Filiale câbles et matériaux avancés d’un groupe Fortune 500 (Zhejiang)',
      zh: '浙江某世界 500 强集团旗下高端线缆制造企业',
    },
    outcome: {
      en: 'National-Level High-Level Talent Program + Research Startup Funding & Expert Support',
      fr: 'Programme national de talents de haut niveau + fonds de démarrage R&D et soutien dédié',
      zh: '获批国家级高层次人才项目 + 科研启动经费与专家支持',
    },
  },
  {
    id: 'case-06',
    slotCode: 'CASE 06',
    status: 'published',
    discipline: {
      en: 'Semiconductor Manufacturing & Advanced Process',
      fr: 'Fabrication de semi-conducteurs & Procédés avancés',
      zh: '半导体制造与先进工艺',
    },
    scholarProfile: {
      en: 'PhD from a QS Top 70 U.S. Engineering University; Technical Deputy Manager at a Fortune 500 global semiconductor foundry leader specializing in advanced process development.',
      fr: 'Doctorat d’une université américaine d’ingénierie (QS Top 70) ; directeur technique adjoint chez un leader mondial Fortune 500 de la fonderie de semi-conducteurs.',
      zh: '美国顶尖工科高校（QS 前 70）博士；现任世界 500 强全球半导体代工领军企业技术副理，专精于先进制程工艺研发。',
    },
    hostPlatform: {
      en: 'Electronic Components Subsidiary of a Major State-Owned ICT Group (Zhejiang)',
      fr: 'Filiale de composants électroniques d’un grand groupe public TIC (Zhejiang)',
      zh: '浙江某大型电子信息央企旗下核心半导体子公司',
    },
    outcome: {
      en: 'National-Level High-Level Talent Program + Research Startup Funding & Settlement Support',
      fr: 'Programme national de talents de haut niveau + fonds de démarrage R&D et aide à l’installation',
      zh: '获批国家级高层次人才项目 + 科研启动经费与安家支持',
    },
  },
  {
    id: 'case-07',
    slotCode: 'CASE 07',
    status: 'published',
    discipline: {
      en: 'Bioengineering & Computational Biology',
      fr: 'Bio-ingénierie & Biologie computationnelle',
      zh: '生物工程与计算生物学',
    },
    scholarProfile: {
      en: 'PhD from a QS Top 60 U.S. Research University; former Computational Biology Platform Team Lead at a Fortune 500 healthcare giant and Chief Scientist at U.S. biotech innovators.',
      fr: 'Doctorat d’une université américaine (QS Top 60) ; ancien responsable d’équipe en biologie computationnelle chez un géant pharmaceutique Fortune 500 et directeur scientifique en biotech.',
      zh: '美国知名研究型高校（QS 前 60）博士；曾任世界 500 强跨国药企计算生物学平台团队负责人及多家美国创新生物科技公司首席科学家。',
    },
    hostPlatform: {
      en: 'State-Controlled Publicly Listed Biopharmaceutical Enterprise (Zhejiang)',
      fr: 'Entreprise biopharmaceutique cotée à capitaux publics (Zhejiang)',
      zh: '浙江某国有控股上市生物制药领军企业',
    },
    outcome: {
      en: 'National-Level High-Level Talent Program + Research Startup Funding & Settlement Support',
      fr: 'Programme national de talents de haut niveau + fonds de démarrage R&D et aide à l’installation',
      zh: '获批国家级高层次人才项目 + 科研启动经费与安家支持',
    },
  },
  {
    id: 'case-08',
    slotCode: 'CASE 08',
    status: 'published',
    discipline: {
      en: 'Biopharmaceuticals & Immuno-Oncology',
      fr: 'Biopharmacie & Immuno-oncologie',
      zh: '生物制药与肿瘤免疫',
    },
    scholarProfile: {
      en: 'PhD from a leading South Korean STEM university; Senior Research Scientist at a premier U.S. medical school and former Senior Pharma Scientist specializing in oncology and immunotherapy.',
      fr: 'Doctorat d’une grande université scientifique sud-coréenne ; chercheur senior dans une faculté de médecine américaine de premier plan, spécialiste en oncologie et immunothérapie.',
      zh: '韩国顶尖理工高校博士；现任美国顶级医学院高级研发科学家，曾任跨国药企高级科学家，专注抗癌药、免疫治疗及分子细胞生物学研究。',
    },
    hostPlatform: {
      en: 'Wholly-Owned R&D Subsidiary of a Listed Biopharma Group (Suzhou)',
      fr: 'Filiale R&D d’un groupe biopharmaceutique coté (Suzhou)',
      zh: '苏州某知名上市生物医药集团全资研发子公司',
    },
    outcome: {
      en: 'National-Level High-Level Talent Program + Research Startup Funding & Settlement Support',
      fr: 'Programme national de talents de haut niveau + fonds de démarrage R&D et aide à l’installation',
      zh: '获批国家级高层次人才项目 + 科研启动经费与安家支持',
    },
  },
  {
    id: 'case-09',
    slotCode: 'CASE 09',
    status: 'published',
    discipline: {
      en: 'Genomics & Molecular Biology',
      fr: 'Génomique & Biologie moléculaire',
      zh: '基因组学与分子生物学',
    },
    scholarProfile: {
      en: 'BSc, MSc & PhD from a World Top-5 UK University; Principal Clinical Scientist at a leading U.S. biopharma enterprise with multiple publications in Nature and high-impact journals.',
      fr: 'Licence, Master et Doctorat d’une université britannique du Top 5 mondial ; chercheur clinique principal dans une biopharma américaine, auteur de publications dans Nature.',
      zh: '英国世界前五名校本硕博；现任美国知名生物制药企业首席临床科学家，在《Nature》等国际顶级期刊发表多篇高影响力论文。',
    },
    hostPlatform: {
      en: 'Provincial Key Life-Sciences Laboratory (Zhejiang)',
      fr: 'Laboratoire clé provincial en sciences de la vie (Zhejiang)',
      zh: '浙江某省级重点生命科学实验室',
    },
    outcome: {
      en: 'National-Level High-Level Talent Program + Research Startup Funding & Settlement Support',
      fr: 'Programme national de talents de haut niveau + fonds de démarrage R&D et aide à l’installation',
      zh: '获批国家级高层次人才项目 + 科研启动经费与安家支持',
    },
  },
];
