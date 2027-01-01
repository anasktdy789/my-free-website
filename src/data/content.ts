export type BlogCategory =
  | 'All'
  | 'SEO & AI Search'
  | 'Paid Ads'
  | 'Others';

export interface EssaySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  afterParagraphs?: string[];
  codeSnippet?: {
    label: string;
    code: string;
  };
}

export interface BlogPost {
  id: string;
  category: Exclude<BlogCategory, 'All'>;
  date: string;
  readTime: string;
  title: string;
  metaDescription?: string;
  excerpt: string;
  topics: string[];
  takeaway: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  sections: EssaySection[];
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverable: string;
  colSpan: 'wide' | 'standard';
  iconKey: 'compass' | 'layers' | 'code' | 'file' | 'chart';
}

export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
  outcome: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const CONTACT = {
  brand: 'AnasKoncepts',
  email: 'anaskkakkengal@gmail.com',
  whatsappHref:
    'https://wa.me/?text=Hi%20AnasKoncepts%2C%20I%20read%20your%20SEO%20and%20AI%20Search%20portfolio%20and%20would%20like%20to%20connect.',
  mailtoHref:
    'mailto:anaskkakkengal@gmail.com?subject=AnasKoncepts%20%E2%80%94%20SEO%20%26%20AI%20Search%20Inquiry',
};

export const HERO_MEDIA = {
  src: '/assets/aistudio/85699F96-1EA8-47B8-BC63-C51BCF920447_b93776f0.PNG',
  alt: 'Portrait of Anas, founder of AnasKoncepts',
};

export const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'SEO & AI Search',
  'Paid Ads',
  'Others',
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'page-speed-and-seo',
    category: 'SEO & AI Search',
    date: 'January 2027',
    readTime: '2 min read',
    title: "Page Speed Matters, but It Isn't Everything",
    metaDescription:
      "A fast page helps visitors, but a high speed score alone won't rank it. Here's what to focus on.",
    excerpt:
      "A fast page helps visitors, but a high speed score alone won't rank it. Here's what to focus on.",
    topics: ['SEO', 'Core Web Vitals', 'UX'],
    takeaway:
      'Fix what frustrates real visitors first—aim for LCP ≤ 2.5s, INP ≤ 200ms, and CLS ≤ 0.1—then improve the content.',
    image: '/src/assets/images/page_speed_core_web_vitals_seo_1798802005078.jpg',
    imageAlt:
      'Black stopwatch beside an open white notebook and glass lens illustrating page speed and Core Web Vitals balanced with useful SEO content',
    featured: true,
    sections: [
      {
        heading: "Why a 100 score isn't the whole story",
        paragraphs: [
          "It's easy to chase a score of 100. But Google's Core Web Vitals are only one part of ranking, and a fast page with a weak answer is still weak.",
          'Check how real visitors experience your page. Aim for main content loading within 2.5 seconds (LCP), response to taps within 200 milliseconds (INP) and a layout shift score of 0.1 or less (CLS). Fix what frustrates people, then improve the content.',
        ],
      },
    ],
  },
  {
    id: 'domain-authority-explained',
    category: 'SEO & AI Search',
    date: 'January 2027',
    readTime: '2 min read',
    title: 'Domain Authority Is Not a Google Ranking Factor',
    metaDescription:
      "What Domain Authority measures, what it doesn't and how to use it sensibly.",
    excerpt:
      "What Domain Authority measures, what it doesn't and how to use it sensibly.",
    topics: ['SEO', 'Domain Authority', 'Links'],
    takeaway:
      'Use DA only to compare link profiles—measure progress with clicks, enquiries, and rankings for searches that matter.',
    image: '/src/assets/images/domain_authority_backlink_profile_seo_1798802006266.jpg',
    imageAlt:
      'Interlocking black basalt and terracotta clay rings on a white stone plinth representing earned backlinks and Domain Authority',
    sections: [
      {
        heading: 'What DA measures—and what it doesn’t',
        paragraphs: [
          "Domain Authority is a score created by Moz. Google doesn't use it to rank pages.",
          "It can help you compare your link profile with competitors', but a rising score doesn't guarantee more traffic. Watch clicks, enquiries and rankings for searches that matter. Links still count, so earn them with work worth referencing.",
        ],
      },
    ],
  },
  {
    id: 'ai-search-starts-with-seo',
    category: 'SEO & AI Search',
    date: 'January 2027',
    readTime: '2 min read',
    title: 'AI Search Still Starts with SEO',
    metaDescription:
      'Simple steps to help your pages get found in AI answers.',
    excerpt: 'Simple steps to help your pages get found in AI answers.',
    topics: ['AI Search', 'SEO', 'GEO'],
    takeaway:
      'Keep pages crawlable, answer clearly with first-hand experience, keep facts current, and track visibility in Search Console.',
    image: '/src/assets/images/ai_search_fundamentals_seo_1798802008753.jpg',
    imageAlt:
      'Clear optical glass cube balanced on a solid dark slate block symbolizing AI search visibility built on strong SEO fundamentals',
    sections: [
      {
        heading: 'The fundamentals still apply',
        paragraphs: [
          'AI search has new names such as GEO and AEO, but Google says optimising for its AI features is still SEO.',
          'Make sure your pages can be crawled and indexed. Answer questions clearly, add your own experience and keep facts current. Then check Search Console to see which pages appear in AI answers. No step guarantees a mention.',
        ],
      },
    ],
  },
  {
    id: 'cost-per-lead-vs-lead-quality',
    category: 'Paid Ads',
    date: 'January 2027',
    readTime: '2 min read',
    title: "A Cheap Lead Isn't Always a Good Lead",
    metaDescription:
      'Why cost per lead alone can mislead you, and what to track with it.',
    excerpt:
      'Why cost per lead alone can mislead you, and what to track with it.',
    topics: ['Performance Marketing', 'Paid Ads', 'Lead Quality'],
    takeaway:
      'Compare campaigns by cost per customer—not just cost per form—and share feedback between ads and sales every week.',
    image: '/src/assets/images/cost_per_lead_vs_lead_quality_ads_1798802005827.jpg',
    imageAlt:
      'Pile of thin crumpled paper slips contrasted with one solid terracotta ceramic sphere illustrating lead quality over low cost per lead',
    sections: [
      {
        heading: 'Look past cost per form',
        paragraphs: [
          'A campaign with a low cost per lead looks great until nobody answers the phone.',
          'Follow each lead further: did they respond, book a visit and become a customer? Compare campaigns by cost per customer, not just cost per form. Share that feedback between your ads and sales teams every week.',
        ],
      },
    ],
  },
];

export const HERO_METRICS: ProofMetric[] = [
  {
    value: '3.8×',
    label: 'Monthly revenue growth',
    detail: 'A clinic I ran performance marketing for',
  },
  {
    value: '2023',
    label: 'In digital marketing',
    detail: 'From on-page SEO to paid ads',
  },
  {
    value: '7',
    label: 'Team members managed',
    detail: 'Video production and graphic design',
  },
  {
    value: '5',
    label: 'Ad platforms',
    detail: 'Meta, Google, LinkedIn, TikTok, Snapchat',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'geo-strategy',
    index: '01.',
    title: 'AI Search & GEO Strategy',
    description:
      'Positioning publications and SaaS brands inside ChatGPT Search, Perplexity, and Google AI Overviews through citation-ready formatting, explicit entity relationships, and corroborating evidence.',
    deliverable: 'Prompt-cluster audit & citation roadmap',
    colSpan: 'wide',
    iconKey: 'compass',
  },
  {
    id: 'technical-seo',
    index: '02.',
    title: 'Technical SEO Architecture',
    description:
      'Eliminating crawl waste, Core Web Vitals bottlenecks, canonical conflicts, and JavaScript rendering gaps across growing content sites.',
    deliverable: 'Crawl, DOM & performance diagnostics',
    colSpan: 'standard',
    iconKey: 'code',
  },
  {
    id: 'structured-data',
    index: '03.',
    title: 'Schema & Entity Graphs',
    description:
      'Unified JSON-LD @graph implementations linking Person, Organization, Article, and Service nodes via clean canonical @id URIs.',
    deliverable: 'Validated JSON-LD architecture',
    colSpan: 'standard',
    iconKey: 'layers',
  },
  {
    id: 'editorial-clusters',
    index: '04.',
    title: 'Editorial & Topical Clusters',
    description:
      'Research-driven essay outlines and pillar hubs built around original evidence and high Information Gain instead of recycled outlines.',
    deliverable: 'Cluster map & editorial briefs',
    colSpan: 'standard',
    iconKey: 'file',
  },
  {
    id: 'search-intelligence',
    index: '05.',
    title: 'Search Intelligence & Attribution',
    description:
      'Connecting organic impressions, AI referral traffic, and prompt-cluster share of voice directly to qualified demand and readership.',
    deliverable: 'Monthly visibility & attribution review',
    colSpan: 'standard',
    iconKey: 'chart',
  },
];

export const PROOF_HIGHLIGHTS: ProofMetric[] = [
  {
    value: '3.4×',
    label: 'Referral growth',
    detail: 'Combined organic search and AI assistant clicks over 12 months on restructured hubs.',
  },
  {
    value: '100%',
    label: 'Indexable DOM',
    detail: 'Primary essays, internal links, and schema shipped in clean server-rendered markup.',
  },
  {
    value: '45+',
    label: 'Deep-dive notes',
    detail: 'Field-tested frameworks covering schema graphs, crawl hygiene, and GEO publishing.',
  },
  {
    value: '0 fluff',
    label: 'Editorial rule',
    detail: 'Every published claim pairs direct action steps with testable search observations.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01.',
    title: 'Audit Search & AI Footprint',
    description:
      'Evaluate crawl efficiency, indexation depth, entity recognition, and how major answer engines currently cite or overlook your core topics.',
    outcome: 'Prioritized gap inventory',
  },
  {
    index: '02.',
    title: 'Architect Entities & Content',
    description:
      'Design connected @graph JSON-LD schemas, shallow internal link paths, and answer-first editorial templates structured for readers and LLMs.',
    outcome: 'Machine-readable content system',
  },
  {
    index: '03.',
    title: 'Publish, Measure & Compound',
    description:
      'Ship research-led essays consistently, track SERP performance alongside AI referral and citation share, and refine winning hubs.',
    outcome: 'Compounding organic authority',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'What does AnasKoncepts publish about?',
    answer:
      'AnasKoncepts publishes field-tested essays, technical teardowns, and practical playbooks at the intersection of Technical SEO, entity architecture, and Generative Engine Optimization (AI Search).',
  },
  {
    question: 'Does optimizing for AI Search hurt traditional Google rankings?',
    answer:
      'No—when implemented cleanly, both reinforce each other. Fast HTML delivery, unambiguous entity schema, shallow internal linking, and direct evidence-backed writing improve both classic SERP rankings and LLM citation rates.',
  },
  {
    question: 'How often are new essays and frameworks published?',
    answer:
      'New long-form essays are added whenever a test, crawl audit, or answer-engine benchmark yields findings worth documenting—prioritizing original evidence over rigid weekly filler.',
  },
  {
    question: 'How can we collaborate on an SEO or AI search project?',
    answer:
      'Email anaskkakkengal@gmail.com directly, use the inquiry form in the contact section below, or open a WhatsApp thread to discuss technical audits, schema systems, or editorial strategy.',
  },
];
