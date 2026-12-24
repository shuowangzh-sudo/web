export interface Dictionary {
  meta: {
    siteTitle: string;
    homeTitle: string;
    homeDesc: string;
    servicesTitle: string;
    servicesDesc: string;
    aboutTitle: string;
    aboutDesc: string;
    insightsTitle: string;
    insightsDesc: string;
    contactTitle: string;
    contactDesc: string;
    privacyTitle: string;
    privacyDesc: string;
  };
  nav: {
    home: string;
    services: string;
    about: string;
    insights: string;
    contact: string;
    cta: string;
    menuOpen: string;
    menuClose: string;
  };
  footer: {
    tagline: string;
    quickLinks: string;
    directContact: string;
    whatsappBtn: string;
    wecomBtn: string;
    privacy: string;
    copyright: string;
  };
  whatsappModal: {
    title: string;
    subtitle: string;
    mobileBtn: string;
    note: string;
    close: string;
  };
  wecomModal: {
    title: string;
    subtitle: string;
    note: string;
    close: string;
  };
  home: {
    eyebrow: string;
    h1: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    trustBadge: string;
    metrics: Array<{ value: string; label: string; sub: string }>;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesDesc: string;
    servicesCards: Array<{
      num: string;
      title: string;
      desc: string;
      bullets: string[];
    }>;
    servicesLink: string;
    partnersEyebrow: string;
    partnersTitle: string;
    partnersDesc: string;
    partnersAcademic: string;
    partnersEnterprise: string;
    processEyebrow: string;
    processTitle: string;
    processDesc: string;
    processSteps: Array<{
      step: string;
      title: string;
      desc: string;
    }>;
    casesEyebrow: string;
    casesTitle: string;
    casesDesc: string;
    casesBadge: string;
    casesFieldLabels: {
      scholar: string;
      host: string;
      outcome: string;
    };
    casesHelperNote: string;
    casesShowMore: string;
    casesShowLess: string;
    faqEyebrow: string;
    faqTitle: string;
    faqAllLink: string;
    faqs: Array<{ q: string; a: string }>;
    finalCtaTitle: string;
    finalCtaDesc: string;
    finalCtaPrimary: string;
    finalCtaSecondary: string;
  };
  servicesPage: {
    eyebrow: string;
    title: string;
    lead: string;
    modesTitle: string;
    modesDesc: string;
    modesHeaders: {
      dimension: string;
      fullTime: string;
      flexible: string;
    };
    modesRows: Array<{
      dimension: string;
      fullTime: string;
      flexible: string;
    }>;
    tiersTitle: string;
    tiersDesc: string;
    tiers: Array<{
      level: string;
      title: string;
      audience: string;
      support: string;
    }>;
    timelineTitle: string;
    timelineDesc: string;
    timelineItems: Array<{
      phase: string;
      duration: string;
      title: string;
      desc: string;
    }>;
    ctaTitle: string;
    ctaBtn: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    lead: string;
    storyTitle: string;
    storyParagraphs: string[];
    zeroFeeTitle: string;
    zeroFeeDesc: string;
    zeroFeePoints: string[];
    credentialsTitle: string;
    credentialsDesc: string;
    credentialsSlots: Array<{
      label: string;
      placeholder: string;
    }>;
    privacyTitle: string;
    privacyDesc: string;
    privacyLink: string;
  };
  insightsPage: {
    eyebrow: string;
    title: string;
    lead: string;
    articlesTitle: string;
    articles: Array<{
      category: string;
      date: string;
      title: string;
      summary: string;
      tag: string;
    }>;
    faqTitle: string;
    faqDesc: string;
    faqs: Array<{ q: string; a: string }>;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    lead: string;
    securityBanner: string;
    form: {
      title: string;
      subtitle: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      whatsappLabel: string;
      whatsappPlaceholder: string;
      countryLabel: string;
      countryPlaceholder: string;
      degreeLabel: string;
      degreeOptions: string[];
      fieldLabel: string;
      fieldPlaceholder: string;
      modeLabel: string;
      modeOptions: string[];
      cvLabel: string;
      cvHint: string;
      cvTooLargeError: string;
      notesLabel: string;
      notesPlaceholder: string;
      privacyConsentPrefix: string;
      privacyConsentLink: string;
      privacyConsentSuffix: string;
      submitBtn: string;
      submittingBtn: string;
      successTitle: string;
      successDesc: string;
      errorTitle: string;
      errorFallback: string;
      turnstileRequiredError: string;
      turnstileUnavailableError: string;
      turnstileFailedError: string;
    };
    direct: {
      title: string;
      desc: string;
      emailLabel: string;
      phoneLabel: string;
      locationLabel: string;
      whatsappTitle: string;
      whatsappDesc: string;
      whatsappMobileBtn: string;
      wecomTitle: string;
      wecomDesc: string;
    };
  };
  privacyPage: {
    eyebrow: string;
    title: string;
    updated: string;
    intro: string;
    sections: Array<{
      heading: string;
      body: string[];
    }>;
  };
}
