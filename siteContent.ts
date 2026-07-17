export type Lang = 'zh' | 'en';

type TextPair = Record<Lang, string>;

export const navItems: { id: string; label: TextPair }[] = [
  { id: 'home', label: { zh: '首页', en: 'Home' } },
  { id: 'about', label: { zh: '关于我们', en: 'About' } },
  { id: 'technology', label: { zh: '核心技术', en: 'Technology' } },
  { id: 'products', label: { zh: '产品与解决方案', en: 'Products & Solutions' } },
  { id: 'ir', label: { zh: '投资者关系', en: 'Investor Relations' } },
  { id: 'contact', label: { zh: '联系我们', en: 'Contact' } },
];

export const content = {
  zh: {
    brand: 'Radio Master',
    company: '瑞玛思特（无锡）测控科技有限公司',
    tagline: '面向新一代射频与半导体产业的高性能测控平台',
    heroTitle: '让复杂的射频与芯片测试变得更精准、更可靠、更智能。',
    heroText: '瑞玛思特专注于射频测试测量、半导体验证、智能化测控平台与工程化交付，为通信、半导体、智能制造及先进电子产业提供可靠的测试与测量能力。',
    primaryCta: '了解解决方案',
    secondaryCta: '联系我们',
    stats: [
      ['RF', '射频测试测量'],
      ['ATE', '自动化测试平台'],
      ['AI+', '智能数据分析'],
      ['Global', '国际化协作能力'],
    ],
    aboutTitle: '关于瑞玛思特',
    aboutText: '瑞玛思特是一家技术驱动型测控科技公司，围绕高频射频、半导体测试、自动化测量与云端一体化平台，构建面向研发验证、工程测试和产业化交付的综合解决方案。公司以严谨的工程能力、开放的合作方式和长期主义的产品理念，服务于客户、合作伙伴及投资机构。',
    techTitle: '核心技术能力',
    techSubtitle: '以系统级测控平台为基础，融合硬件、软件、算法与工程服务。',
    productsTitle: '产品与解决方案',
    irTitle: '投资者关系',
    irText: '公司重视透明、专业和长期的投资者沟通，持续提升公司治理、信息披露与产业协同能力。此页面可进一步扩展为公告、融资信息、股东沟通、公司治理和投资者资料下载中心。',
    contactTitle: '联系我们',
    contactText: '欢迎客户、合作伙伴、投资机构及产业生态伙伴与我们联系。',
    footer: '© 2026 瑞玛思特（无锡）测控科技有限公司. All rights reserved.',
  },
  en: {
    brand: 'Radio Master',
    company: 'Radio Master (Wuxi) Test & Measurement Technology Co., Ltd.',
    tagline: 'High-performance test and measurement platforms for next-generation RF and semiconductor industries',
    heroTitle: 'Making complex RF and semiconductor testing more precise, reliable, and intelligent.',
    heroText: 'Radio Master focuses on RF test and measurement, semiconductor validation, intelligent test platforms, and engineering delivery, serving communications, semiconductors, smart manufacturing, and advanced electronics industries.',
    primaryCta: 'Explore Solutions',
    secondaryCta: 'Contact Us',
    stats: [
      ['RF', 'RF Test & Measurement'],
      ['ATE', 'Automated Test Platforms'],
      ['AI+', 'Intelligent Data Analytics'],
      ['Global', 'International Collaboration'],
    ],
    aboutTitle: 'About Radio Master',
    aboutText: 'Radio Master is a technology-driven test and measurement company focused on high-frequency RF, semiconductor testing, automated measurement, and cloud-integrated platforms. The company builds integrated solutions for R&D validation, engineering testing, and industrial deployment, serving customers, partners, and investors with disciplined engineering capabilities and a long-term product vision.',
    techTitle: 'Core Technology Capabilities',
    techSubtitle: 'A system-level test platform integrating hardware, software, algorithms, and engineering services.',
    productsTitle: 'Products & Solutions',
    irTitle: 'Investor Relations',
    irText: 'The company values transparent, professional, and long-term investor communication. This section can be expanded into announcements, financing updates, governance information, investor materials, and shareholder communication resources.',
    contactTitle: 'Contact Us',
    contactText: 'We welcome inquiries from customers, partners, investors, and industry ecosystem participants.',
    footer: '© 2026 Radio Master (Wuxi) Test & Measurement Technology Co., Ltd. All rights reserved.',
  },
};

export const technologies = {
  zh: [
    { title: '射频测试测量', desc: '覆盖高频信号、器件验证、系统级测试与工程应用场景。' },
    { title: '云端一体化平台', desc: '支持测试数据采集、远程协同、可视化分析与持续优化。' },
    { title: '多传感器融合', desc: '结合多源数据，提高测试过程的稳定性、准确性与可追溯性。' },
    { title: '自动化测试系统', desc: '面向研发、试产与量产阶段，提升效率并降低人工误差。' },
  ],
  en: [
    { title: 'RF Test & Measurement', desc: 'Covering high-frequency signals, device validation, system-level testing, and engineering applications.' },
    { title: 'Cloud-Integrated Platform', desc: 'Supporting data acquisition, remote collaboration, visualization, and continuous optimization.' },
    { title: 'Multi-Sensor Fusion', desc: 'Combining multi-source data to improve stability, accuracy, and traceability.' },
    { title: 'Automated Test Systems', desc: 'Improving efficiency and reducing manual errors across R&D, pilot production, and mass production.' },
  ],
};

export const products = {
  zh: [
    { title: '射频测试平台', desc: '面向通信设备、射频芯片、模组及系统级测试的高性能平台。' },
    { title: '半导体验证方案', desc: '支持芯片研发验证、工程测试、可靠性评估与数据分析。' },
    { title: '智能测控系统', desc: '通过软硬件协同和自动化流程，实现测试过程数字化和智能化。' },
  ],
  en: [
    { title: 'RF Test Platforms', desc: 'High-performance platforms for communication devices, RF chips, modules, and system-level testing.' },
    { title: 'Semiconductor Validation', desc: 'Supporting chip validation, engineering testing, reliability assessment, and data analytics.' },
    { title: 'Intelligent Measurement Systems', desc: 'Digitizing and intelligentizing test workflows through software-hardware integration.' },
  ],
};

export const contact = {
  email: 'contact@radiomaster.example',
  phone: '+86 000 0000 0000',
  addressZh: '中国江苏省无锡市',
  addressEn: 'Wuxi, Jiangsu Province, China',
};
