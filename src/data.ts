import { Testimonial, FaqItem, FeatureItem } from './types';

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Sarah Jenkins',
    role: 'Former Corporate Accountant',
    storeCategory: 'Home Decor & Print On Demand',
    revenue: '$38,420',
    timePeriod: 'Last 60 Days',
    quote: 'I wanted an online business but had zero graphic design skills and zero spare hours as a mom. Ramiel Labs set up my entire store, loaded the AI automation templates, and trained me. I can push high-quality designs to my storefront with literally one click.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 't2',
    name: 'Marcus Thorne',
    role: 'Software Engineer',
    storeCategory: 'Custom Apparel & Graphic Arts',
    revenue: '$112,850',
    timePeriod: 'First 5 Months',
    quote: 'The systems they installed are elite. This is not another guru course. We got the actual custom code, templates, and API automations that do the research, mockup renderings, and listing creation for us. It turned a 20-hour-a-week task into a 15-minute dashboard review.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200'
  },
  {
    id: 't3',
    name: 'Elena Rostova',
    role: 'Digital Marketer',
    storeCategory: 'Personalized Gifts & Accessories',
    revenue: '$64,190',
    timePeriod: 'Net Profit 90 Days',
    quote: 'They solved the absolute worst part of ecommerce: mockup creation and manual uploading. The one-click publishing sync makes scale feel effortless. Highly recommend booking a call with them if you are actually serious about scale.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
  }
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq1',
    question: 'Is this a course?',
    answer: 'No, this is completely different. Most programs sell video courses where you have to do all the work, fail at graphics, learn SEO, and config the store yourself. Ramiel Labs is an implementation partner. We build and install the actual, complete Etsy business infrastructure, setup your branding, integrate our custom AI-powered listing automations, and hand you a fully operational system.'
  },
  {
    id: 'faq2',
    question: 'Do I need experience in ecommerce, design, or SEO?',
    answer: 'Absolutely not. This is exactly why we spent years perfecting our automation. The system handles the niche analysis, uses custom AI models for elegant design suggestions, makes beautiful high-end lifestyle mockups, writes high-converting descriptions, and matches trending Etsy search phrases automatically.'
  },
  {
    id: 'faq3',
    question: 'How long does the setup and installation take?',
    answer: 'Most custom store infrastructures, logo creations, brand guidelines, and automation pipeline setups are completed and deployed within 5 to 7 business days from onboarding, subject to your immediate responsiveness and onboarding details.'
  },
  {
    id: 'faq4',
    question: 'Is income or revenue guaranteed?',
    answer: 'No. No legitimate ecommerce or automated business can guarantee income, as success rests on user diligence, competitive markets, platform policy compliance, general demand, and active system usage. However, we drastically minimize failure rates by replacing tedious, error-prone manual labor with systematic, high-converting ecommerce automation.'
  },
  {
    id: 'faq5',
    question: 'Do I need design skills or expensive software?',
    answer: 'No expensive Photoshop licenses or design degrees required. Our proprietary AI workflows generate gorgeous print-ready vector designs and mockups inside the integrated, custom dashboard that we provide.'
  },
  {
    id: 'faq6',
    question: 'How much budget do I need to start operating?',
    answer: 'Because of our Print-On-Demand integration model, you carry zero physical inventory. You only purchase products from manufacturing partners after a customer pays you on Etsy, meaning active operating capital can be kept extremely lean.'
  }
];

export const CORE_FEATURES: FeatureItem[] = [
  {
    id: 'feat1',
    title: 'Etsy Store Setup & Branding',
    description: 'We craft a high-end corporate identity for your shop from scratch.',
    details: [
      'Custom premium vector logo design',
      'High-converting shop header & banner graphics',
      'Configuring optimized shipping profiles',
      'Legal and payment gateway integration guidelines'
    ],
    iconName: 'Store'
  },
  {
    id: 'feat2',
    title: 'Product Research & AI Trend Discovery',
    description: 'Stop guessing which products sell. Use algorithm-driven niche validation.',
    details: [
      'Proprietary search term scoring engines',
      'Competitor listing velocity trackers',
      'Seasonal demand spikes forecasting',
      'High-margin vector template categories'
    ],
    iconName: 'Cpu'
  },
  {
    id: 'feat3',
    title: 'AI Design Generation & Upscaling',
    description: 'Design vectors and custom high-resolution apparel graphics in seconds.',
    details: [
      'Fine-tuned AI creative direction pipelines',
      'Strict legal vector filtering to avoid copyright fatigue',
      'One-click lossless upscaling in print-ready resolutions',
      'Aesthetic grid layout previews'
    ],
    iconName: 'Sparkles'
  },
  {
    id: 'feat4',
    title: 'Automated 3D Mockup Creation',
    description: 'Convert raw digital art into breathtaking realistic high-ticket lifestyle photos.',
    details: [
      'Dynamic physical product mapping (mockups)',
      'Highly stylized minimalist models and room scenes',
      'Correct aspect ratio optimization for Etsy scroll views',
      'Bulk catalog rendering in under 30 seconds'
    ],
    iconName: 'Image'
  },
  {
    id: 'feat5',
    title: 'Automated Listings & SEO Sync',
    description: 'Generate high-ranking meta titles, tags, and rich marketing descriptions.',
    details: [
      'Semantic keyword tag maps',
      'Algorithmic listing text designed to maximize conversion',
      'Automated pricing matrices based on competitor margins',
      'Category attribute optimization'
    ],
    iconName: 'Search'
  },
  {
    id: 'feat6',
    title: 'One-Click Publishing Pipeline',
    description: 'Synchronize files, listings, and production templates natively.',
    details: [
      'Direct print provider API handshakes',
      'Automatic order forwarding & fulfillment tracking',
      'Full catalog deployment in minutes rather than weeks',
      'Custom seller dashboard overlay'
    ],
    iconName: 'Zap'
  },
  {
    id: 'feat7',
    title: 'Elite Training Resources',
    description: 'We do not just leave you with tools. We teach you exactly how to wield them.',
    details: [
      'Comprehensive on-demand video system walkthroughs',
      'Pricing strategy and holiday marketing scale guides',
      'Platform policy navigation and safety playbooks',
      'Customer service automated macro templates'
    ],
    iconName: 'GraduationCap'
  },
  {
    id: 'feat8',
    title: 'Direct Onboarding Support',
    description: 'Access our advisors directly to review performance metrics.',
    details: [
      '1-on-1 strategy handoff sessions',
      'Live chat triage for store configuration',
      'Product assortment feedback reviews',
      'Ongoing system updates and patch notes'
    ],
    iconName: 'Headphones'
  }
];

export const MANUAL_VS_AUTOMATED_METRICS = [
  {
    aspect: 'Product Niche Research',
    manual: '10–12 hours manual scanning (guesswork)',
    automated: 'Instant algorithmic catalog scans',
    isPositive: true,
  },
  {
    aspect: 'High-Resolution Graphic Design',
    manual: '3-4 hours per product in Photoshop/Canva',
    automated: 'One-click AI upscaled generator (under 1 min)',
    isPositive: true,
  },
  {
    aspect: 'Lifestyle Mockups',
    manual: 'Buying expensive templates + manual warping',
    automated: 'Automated 3D projection rendering',
    isPositive: true,
  },
  {
    aspect: 'Etsy SEO & Keywords',
    manual: 'Guessing tags or buying massive course notes',
    automated: 'AI-generated tags based on active crawler listings',
    isPositive: true,
  },
  {
    aspect: 'Uploading & Publishing',
    manual: '15-20 minutes manually per product listing',
    automated: 'One-click direct publishing sync',
    isPositive: true,
  },
  {
    aspect: 'Order Fulfillment',
    manual: 'Manual purchase order placement & copy-pasting',
    automated: 'Completely automated Print-On-Demand pipeline',
    isPositive: true,
  }
];
