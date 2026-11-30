import type { Locale } from '../i18n/config';

export interface NdaClause {
  title: string;
  paragraphs: string[];
  fillInLabel?: string;
}

export interface NdaContent {
  metaTitle: string;
  metaDesc: string;
  toolbarNote: string;
  printBtn: string;
  docCategory: string;
  docTitle: string;
  docSubtitle: string;
  partiesTitle: string;
  partyALabel: string;
  partyAName: string;
  partyADetails: string;
  partyBLabel: string;
  partyBFields: {
    name: string;
    idOrEmail: string;
    date: string;
  };
  preamble: string;
  clauses: NdaClause[];
  signatureTitle: string;
  signatureIntro: string;
  sigPartyA: {
    heading: string;
    entity: string;
    repLabel: string;
    dateLabel: string;
    sealNote: string;
  };
  sigPartyB: {
    heading: string;
    sigLabel: string;
    nameLabel: string;
    dateLabel: string;
  };
  footerNote: string;
}

export const NDA_CONTENT: Record<Locale, NdaContent> = {
  en: {
    metaTitle: 'Mutual Non-Disclosure & Exclusive Application Agreement | Guicai Global Talent Solutions',
    metaDesc: 'Standard Mutual Non-Disclosure & Exclusive Application Agreement for international scholar eligibility assessment and talent program filing.',
    toolbarNote: 'Confidential Direct Link · Optimized for A4 Printing & PDF Export',
    printBtn: 'Print / Save as PDF',
    docCategory: 'CONFIDENTIAL LEGAL AGREEMENT',
    docTitle: 'Mutual Non-Disclosure & Exclusive Application Agreement',
    docSubtitle: 'For High-Level Talent Eligibility Assessment, Advisory & Exclusive Program Filing',
    partiesTitle: 'Contracting Parties',
    partyALabel: 'Party A (Advisory Firm)',
    partyAName: 'Guicai Global Talent Solutions',
    partyADetails: 'Operated by Hangzhou Guicai Digital Technology Co., Ltd. (杭州归才数字科技有限公司) · Hangzhou, Zhejiang, China · Compliance Desk: contact@guicaitalent.com',
    partyBLabel: 'Party B (Candidate / Scholar)',
    partyBFields: {
      name: 'Full Name',
      idOrEmail: 'Last 4 Digits of Passport / ID, or Email',
      date: 'Effective Date',
    },
    preamble:
      'In connection with the preliminary eligibility evaluation, talent program advisory, and exclusive application filing between Party A and Party B (each a "Party" and collectively the "Parties"), both Parties agree to the following binding confidentiality and exclusive authorization terms:',
    clauses: [
      {
        title: '1. Definition of Confidential Information',
        paragraphs: [
          '"Confidential Information" includes all non-public materials, records, and communications disclosed by either Party in written, electronic, or oral form during the engagement.',
          'For Party B (Candidate / Scholar), this specifically encompasses Curriculum Vitae (CVs), unpublished scientific research, patent applications or technical details, business or research proposals, and identity or academic verification documents.',
          'For Party A (Guicai Global Talent Solutions), this specifically encompasses proprietary talent-program application strategies, internal policy analyses, and non-public host enterprise R&D requirements.',
        ],
      },
      {
        title: '2. Strict Confidentiality & Prohibition of Unauthorized Disclosure',
        paragraphs: [
          'Each Party shall hold the other Party’s Confidential Information in strict confidence using at least the same degree of care it uses to protect its own sensitive records, and in no event less than a reasonable professional standard.',
          'Without Party B’s separate, explicit prior written consent for a specific opportunity, Party A shall never disclose, forward, sell, or share Party B’s CV, identity, contact details, or research documents to any prospective host employer, university, research institute, partner organization, or third party.',
        ],
      },
      {
        title: '3. Compliance & Limitation of Use',
        paragraphs: [
          'Confidential Information shall be used strictly and exclusively for high-level talent program eligibility evaluation, compliance review, and advisory consultation between the Parties.',
          'Party A shall process all personal and academic records in compliance with applicable international data protection standards, including the EU General Data Protection Regulation (GDPR), the Personal Information Protection Law of China (PIPL), and North American privacy frameworks (CCPA/CPRA and PIPEDA).',
        ],
      },
      {
        title: '4. Return & Permanent Destruction of Information',
        paragraphs: [
          'Party B may instruct Party A in writing (including via email to contact@guicaitalent.com) at any time to cease processing and permanently destroy all electronic and physical copies of Party B’s Confidential Information.',
          'Upon receipt of such written notice, Party A shall complete permanent deletion within fifteen (15) business days and provide written confirmation to Party B, except where retention is strictly mandated by applicable law.',
        ],
      },
      {
        title: '5. Term of Confidentiality',
        paragraphs: [
          'This Agreement takes effect on the date signed by both Parties. The confidentiality obligations herein shall remain in full force and effect for three (3) years from the Effective Date, or until the relevant Confidential Information lawfully enters the public domain through no breach of this Agreement, whichever occurs earlier.',
        ],
      },
      {
        title: '6. Exclusive Application Authorization',
        fillInLabel: 'Application Batch / Target Program',
        paragraphs: [
          'Sole Authorization: Party B hereby designates and authorizes Party A (Guicai Global Talent Solutions) as Party B’s sole and exclusive advisory and application service agency for the high-level talent program and batch specified above.',
          'Prohibition of Duplicate Submissions: During the exclusivity period—commencing on the Effective Date and continuing until the official publication of final review results for the specified batch (or until earlier mutual written termination)—Party B undertakes not to submit duplicate application materials for the same program through any other agency, intermediary, third party, or independently, so as to avoid triggering official deduplication checks that could invalidate eligibility.',
          'Representation of Authenticity: Party B represents and warrants that all submitted academic degrees, documentation of 3+ years of post-PhD professional or research experience, and scientific/R&D achievements are genuine, accurate, and legally verifiable.',
        ],
      },
      {
        title: '7. Entire Understanding & Execution',
        paragraphs: [
          'This Agreement represents the complete confidentiality and exclusive-application understanding between the Parties for the specified advisory phase and may be executed in electronic or PDF counterparts, each of which constitutes a valid original. This Agreement does not obligate either Party to enter into any employment or commercial contract.',
        ],
      },
    ],
    signatureTitle: 'Execution & Signatures',
    signatureIntro: 'IN WITNESS WHEREOF, the Parties have executed this Mutual Non-Disclosure & Exclusive Application Agreement as of the date set forth below.',
    sigPartyA: {
      heading: 'Party A: Guicai Global Talent Solutions',
      entity: 'Hangzhou Guicai Digital Technology Co., Ltd.',
      repLabel: 'Authorized Signature',
      dateLabel: 'Date',
      sealNote: 'Corporate Seal / Stamp Area',
    },
    sigPartyB: {
      heading: 'Party B: Candidate / Scholar',
      sigLabel: 'Signature',
      nameLabel: 'Printed Name',
      dateLabel: 'Date',
    },
    footerNote: 'Guicai Global Talent Solutions · Confidential Advisory Document · contact@guicaitalent.com',
  },

  fr: {
    metaTitle: 'Accord de Confidentialité Mutuelle et de Candidature Exclusive | Guicai Global Talent Solutions',
    metaDesc: 'Accord de confidentialité mutuelle et de mandat exclusif de candidature pour les chercheurs internationaux.',
    toolbarNote: 'Lien direct confidentiel · Optimisé pour l’impression A4 et l’export PDF',
    printBtn: 'Imprimer / Enregistrer en PDF',
    docCategory: 'ACCORD JURIDIQUE CONFIDENTIEL',
    docTitle: 'Accord de Confidentialité Mutuelle et de Candidature Exclusive',
    docSubtitle: 'Évaluation d’éligibilité des talents scientifiques, conseil & candidature exclusive',
    partiesTitle: 'Parties contractantes',
    partyALabel: 'Partie A (Cabinet de conseil)',
    partyAName: 'Guicai Global Talent Solutions',
    partyADetails: 'Exploité par Hangzhou Guicai Digital Technology Co., Ltd. (杭州归才数字科技有限公司) · Hangzhou, Zhejiang, Chine · Contact conformité : contact@guicaitalent.com',
    partyBLabel: 'Partie B (Candidat / Chercheur)',
    partyBFields: {
      name: 'Nom complet',
      idOrEmail: '4 derniers chiffres du passeport / pièce d’identité, ou e-mail',
      date: 'Date d’effet',
    },
    preamble:
      'Dans le cadre de l’évaluation préliminaire d’éligibilité, du conseil relatif aux programmes de talents et du dépôt exclusif de candidature entre la Partie A et la Partie B (chacune une « Partie » et ensemble les « Parties »), les Parties conviennent des engagements contraignants suivants :',
    clauses: [
      {
        title: '1. Définition des informations confidentielles',
        paragraphs: [
          'Les « Informations confidentielles » désignent l’ensemble des documents, données et échanges non publics communiqués par l’une ou l’autre Partie sous forme écrite, électronique ou orale au cours de la mission.',
          'Pour la Partie B (Candidat / Chercheur), cela inclut notamment le CV, les travaux de recherche non publiés, les détails techniques ou brevets, les projets scientifiques/plans d’affaires ainsi que les justificatifs d’identité et de diplômes.',
          'Pour la Partie A (Guicai Global Talent Solutions), cela inclut les stratégies de candidature aux programmes de talents, les analyses politiques internes et les besoins R&D confidentiels des entreprises d’accueil.',
        ],
      },
      {
        title: '2. Confidentialité stricte et interdiction de divulgation non autorisée',
        paragraphs: [
          'Chaque Partie s’engage à préserver la stricte confidentialité des Informations confidentielles de l’autre Partie avec un degré de diligence au moins équivalent à celui appliqué à ses propres données sensibles.',
          'Sans le consentement écrit préalable, distinct et explicite de la Partie B pour une opportunité précise, la Partie A ne divulguera, ne transmettra, ne vendra ni ne partagera jamais le CV, l’identité, les coordonnées ou les documents de recherche de la Partie B à un employeur potentiel, une université, un laboratoire ou un tiers.',
        ],
      },
      {
        title: '3. Conformité et limitation d’usage',
        paragraphs: [
          'Les Informations confidentielles sont utilisées exclusivement aux fins d’évaluation d’éligibilité aux programmes de talents de haut niveau, de revue de conformité et de conseil entre les Parties.',
          'La Partie A traite toutes les données personnelles et académiques en conformité avec les standards internationaux applicables, notamment le RGPD (UE), la loi chinoise PIPL et les cadres nord-américains de protection des données (CCPA/CPRA et PIPEDA).',
        ],
      },
      {
        title: '4. Restitution et destruction définitive des informations',
        paragraphs: [
          'La Partie B peut demander par écrit à tout moment (notamment par e-mail à contact@guicaitalent.com) la cessation du traitement et la destruction définitive de toutes les copies électroniques et papier de ses Informations confidentielles.',
          'À réception de cette demande écrite, la Partie A procède à la suppression définitive dans un délai maximum de quinze (15) jours ouvrés et en adresse confirmation écrite à la Partie B, sauf obligation légale impérative de conservation.',
        ],
      },
      {
        title: '5. Durée de confidentialité',
        paragraphs: [
          'Le présent Accord entre en vigueur à sa date de signature. Les obligations de confidentialité demeurent pleinement applicables pendant une durée de trois (3) ans à compter de la date d’effet, ou jusqu’à ce que les informations concernées tombent licitement dans le domaine public sans manquement au présent Accord.',
        ],
      },
      {
        title: '6. Autorisation de candidature exclusive',
        fillInLabel: 'Session de candidature / Programme visé',
        paragraphs: [
          'Mandat exclusif : La Partie B désigne et autorise la Partie A (Guicai Global Talent Solutions) en qualité de seul et unique cabinet de conseil mandaté pour le dépôt de sa candidature au programme de talents de haut niveau et à la session indiqués ci-dessus.',
          'Interdiction de double dépôt : Pendant la période d’exclusivité — courant de la date de signature jusqu’à la publication officielle des résultats d’évaluation de ladite session (ou résiliation écrite mutuelle) — la Partie B s’engage à ne pas soumettre de dossier en double pour le même programme via un autre intermédiaire, un tiers ou à titre individuel, afin d’éviter tout contrôle anti-doublon entraînant l’invalidation de la candidature.',
          'Garantie d’authenticité des justificatifs : La Partie B certifie l’exactitude et l’authenticité de ses diplômes, de ses justificatifs d’au moins 3 ans d’expérience post-doctorale ainsi que de l’ensemble de ses réalisations scientifiques et R&D.',
        ],
      },
      {
        title: '7. Intégralité et signature',
        paragraphs: [
          'Le présent Accord constitue l’intégralité de l’engagement de confidentialité et d’exclusivité de candidature entre les Parties pour la phase considérée et peut être signé sous forme électronique ou PDF. Il n’emporte aucune obligation de conclure un contrat de travail ou de projet.',
        ],
      },
    ],
    signatureTitle: 'Signatures et cachet',
    signatureIntro: 'EN FOI DE QUOI, les Parties ont signé le présent Accord de Confidentialité Mutuelle et de Candidature Exclusive à la date indiquée ci-dessous.',
    sigPartyA: {
      heading: 'Partie A : Guicai Global Talent Solutions',
      entity: 'Hangzhou Guicai Digital Technology Co., Ltd.',
      repLabel: 'Signature autorisée',
      dateLabel: 'Date',
      sealNote: 'Emplacement du cachet officiel',
    },
    sigPartyB: {
      heading: 'Partie B : Candidat / Chercheur',
      sigLabel: 'Signature',
      nameLabel: 'Nom en lettres capitales',
      dateLabel: 'Date',
    },
    footerNote: 'Guicai Global Talent Solutions · Document confidentiel · contact@guicaitalent.com',
  },

  zh: {
    metaTitle: '双向保密及排他申报授权协议 | Guicai Global Talent Solutions',
    metaDesc: '适用于海外高层次人才初评、保密沟通与独家委托申报的标准协议（支持一键打印 / 另存为 PDF）。',
    toolbarNote: '顾问专用保密直链 · 已适配标准 A4 排版打印与 PDF 导出',
    printBtn: '打印 / 另存为 PDF',
    docCategory: '保密与授权法律协议',
    docTitle: '双向保密及排他申报授权协议',
    docSubtitle: '适用于海外高层次人才资格初评、保密沟通与独家委托申报',
    partiesTitle: '缔约双方信息',
    partyALabel: '甲方（顾问机构）',
    partyAName: 'Guicai Global Talent Solutions（归才国际）',
    partyADetails: '运营主体：杭州归才数字科技有限公司 · 中国浙江杭州 · 合规与隐私联络邮箱：contact@guicaitalent.com',
    partyBLabel: '乙方（候选人 / 学者）',
    partyBFields: {
      name: '姓名',
      idOrEmail: '护照/证件号后四位或联系邮箱',
      date: '签署日期',
    },
    preamble:
      '鉴于甲方与乙方（单称“一方”，合称“双方”）拟就高层次人才项目资格初评、申报咨询及独家委托申报事宜开展合作，双方本着平等、诚信、严格保密的原则，达成如下具有法律约束力的条款：',
    clauses: [
      {
        title: '第一条 保密信息定义',
        paragraphs: [
          '本协议所称“保密信息”，是指任何一方在沟通、评估及申报过程中，以书面、电子或口头形式向另一方披露的一切非公开材料、数据及信息。',
          '就乙方（候选人/学者）而言，包括但不限于个人简历（CV）、未公开科研成果、专利细节与技术方案、商业或研究计划书，以及身份与学历学位证明文件。',
          '就甲方（归才国际）而言，包括但不限于高层次人才项目申报策略、内部政策研判分析及非公开的依托企业研发需求信息。',
        ],
      },
      {
        title: '第二条 严格保密与禁止未经授权披露',
        paragraphs: [
          '双方应对彼此披露的保密信息采取不低于保护自身机密信息的审慎标准予以严格保密，防止任何形式的泄露或不当使用。',
          '未经乙方针对特定合作机会另行书面单独同意，甲方绝不向任何第三方用人单位、高校、科研机构、合作方或个人披露、转发、出售或共享乙方的简历、身份信息、联系方式及科研资料。',
        ],
      },
      {
        title: '第三条 合规与用途限制',
        paragraphs: [
          '双方获得的保密信息仅限用于高层次人才项目资格评估、合规性审查及申报咨询沟通，不得用于任何与本协议目的无关的商业用途。',
          '甲方承诺严格遵循欧盟《通用数据保护条例》（GDPR）、中国《个人信息保护法》（PIPL）及北美数据保护标准（CCPA/CPRA、PIPEDA）处理并保护乙方的个人及学术资料。',
        ],
      },
      {
        title: '第四条 信息归还与销毁',
        paragraphs: [
          '乙方有权随时以书面形式（包括发送邮件至 contact@guicaitalent.com）要求甲方停止处理并永久销毁乙方提交的所有电子及纸质保密信息副本。',
          '甲方应在收到乙方书面要求后的十五（15）个工作日内完成永久删除或销毁，并向乙方出具书面确认（法律法规另有强制留存规定的除外）。',
        ],
      },
      {
        title: '第五条 保密期限',
        paragraphs: [
          '本协议自双方签署之日起生效。本协议项下的保密义务自生效之日起持续三（3）年，或直至相关保密信息非因违约而合法进入公共领域之日止（以先到者为准）。',
        ],
      },
      {
        title: '第六条 排他申报授权',
        fillInLabel: '申报批次 / 目标项目',
        paragraphs: [
          '唯一委托授权：乙方正式授权甲方（Guicai Global Talent Solutions / 归才国际）作为乙方上述批次高层次人才项目申报的唯一独家委托服务机构。',
          '禁止重复申报：在排他有效期内（自本协议签署之日起至本批次项目评审结果正式公布之日止，或经双方书面协商解除本协议之日止），乙方承诺不通过任何其他中介机构、第三方或自行重复提交同一项目的申报材料，以免触发官方系统查重机制导致申报资格作废。',
          '材料真实性承诺：乙方保证其向甲方提供的学历学位证明、博士毕业满 3 年及以上的工作/科研年限证明以及所有科研成果均真实、准确、有效。',
        ],
      },
      {
        title: '第七条 协议生效与签署说明',
        paragraphs: [
          '本协议构成双方在评估与申报阶段就保密及排他授权事宜达成的完整合意，支持电子签章或打印签署扫描件，均具同等效力。本协议的签署不构成任何一方必须签订聘用合同或项目合作协议的义务。',
        ],
      },
    ],
    signatureTitle: '签署栏',
    signatureIntro: '双方确认已充分阅读并理解本协议全部条款，兹于下方签署生效：',
    sigPartyA: {
      heading: '甲方：Guicai Global Talent Solutions（归才国际）',
      entity: '杭州归才数字科技有限公司',
      repLabel: '授权代表签字',
      dateLabel: '日期',
      sealNote: '甲方公章 / 合同专用章盖章区',
    },
    sigPartyB: {
      heading: '乙方：候选人 / 学者',
      sigLabel: '本人签字',
      nameLabel: '正楷姓名',
      dateLabel: '日期',
    },
    footerNote: 'Guicai Global Talent Solutions（杭州归才数字科技有限公司） · 保密与排他授权文件 · contact@guicaitalent.com',
  },
};
