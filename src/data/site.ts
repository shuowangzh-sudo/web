export const SITE_CONFIG = {
  brandName: 'Guicai Global Talent Solutions',
  brandShort: 'Guicai Global',
  legalEntityZh: '杭州归才数字科技有限公司',
  legalEntityEn: 'Hangzhou Guicai Digital Technology Co., Ltd.',
  yearsExperience: 10,
  domain: 'https://www.guicaitalent.com',
  email: 'contact@guicaitalent.com',
  // Official international phone & WhatsApp direct link
  phoneDisplay: '+86 18557050168',
  phoneHref: 'tel:+8618557050168',
  whatsappUrl: 'https://wa.me/8618557050168',
  // Replace placeholder QR files in public/images/ with your real QR images
  whatsappQrImage: '/images/whatsapp-qr-placeholder.svg',
  wecomQrImage: '/images/wecom-qr-placeholder.svg',
  officeLocation: {
    en: 'Hangzhou, Zhejiang, China',
    fr: 'Hangzhou, Zhejiang, Chine',
    zh: '中国 · 浙江杭州',
  },
  // Assessment API endpoint (served by Cloudflare Pages Functions at /api/assessment)
  assessmentEndpoint: '/api/assessment',
} as const;
