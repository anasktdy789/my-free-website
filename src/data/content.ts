export type BlogCategory =
  | 'All'
  | 'AI Search (GEO)'
  | 'Technical SEO'
  | 'Content Strategy';

export interface EssaySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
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
  src: '/src/assets/images/hero_search_editorial_1798614858091.jpg',
  alt: 'Optical glass prism refracting violet light across dark slate stone and crisp white architectural paper',
};

export const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'AI Search (GEO)',
  'Technical SEO',
  'Content Strategy',
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'geo-entity-citations',
    category: 'AI Search (GEO)',
    date: 'May 2025',
    readTime: '6 min read',
    title: 'From Blue Links to Citations: Structuring Entities for AI Search',
    excerpt:
      'How retrieval-augmented engines like Perplexity, ChatGPT Search, and Google AI Overviews evaluate source authority, entity clarity, and cross-domain consensus.',
    topics: ['Entity SEO', 'LLM Retrieval', 'GEO'],
    takeaway:
      'Citation share depends on clear entity-attribute triples corroborated across independent trusted domains.',
    image: '/src/assets/images/blog_entity_citations_1798614856999.jpg',
    imageAlt:
      'Interconnected translucent glass planes and dark architectural rods symbolizing entity knowledge graphs',
    featured: true,
    sections: [
      {
        heading: 'Why Retrieval Works Differently Than Classic Ranking',
        paragraphs: [
          'Traditional search rewarded keyword alignment and link velocity pointing to a single URL. Generative answer engines work in two stages: they decompose a complex prompt into focused sub-questions, retrieve high-confidence passages, and synthesize an answer grounded in consensus.',
          'When an article buries its core claim under three paragraphs of preamble, retrieval chunks miss the insight entirely. Pages that win consistent citations lead each subsection with a crisp, self-contained answer that makes sense even when lifted out of context.',
        ],
      },
      {
        heading: 'Implementation Checklist for Citation-Ready Pages',
        paragraphs: [
          'Treat every pillar essay as a structured reference document that both human practitioners and language models can verify rapidly.',
        ],
        bullets: [
          'Open key subsections with a direct 35 to 50 word factual statement before expanding into nuance.',
          'Tie every named concept, author, and organization together using explicit sameAs references inside JSON-LD.',
          'Pair qualitative advice with reproducible benchmarks, concrete timeframes, or named test conditions.',
          'Keep heading hierarchies strictly sequential so passage chunkers preserve parent-child context.',
        ],
      },
      {
        heading: 'Corroboration Beyond Your Own Domain',
        paragraphs: [
          'A single page asserting authority rarely convinces an answer engine on its own. External mentions in industry roundups, technical documentation, podcast transcripts, and open datasets reinforce the same entity-attribute relationships until your site becomes the natural primary source to cite.',
        ],
      },
    ],
  },
  {
    id: 'information-gain-architecture',
    category: 'Content Strategy',
    date: 'April 2025',
    readTime: '5 min read',
    title: 'Information Gain as a Moat Against Commodity AI Content',
    excerpt:
      'Why repeating consensus top-10 SERP outlines no longer compounds—and how first-hand testing and original frameworks build lasting organic visibility.',
    topics: ['Information Gain', 'Editorial SEO', 'E-E-A-T'],
    takeaway:
      'Search systems actively discount derivative summaries and reward documents that introduce net-new evidence.',
    image: '/src/assets/images/blog_information_gain_1798614858228.jpg',
    imageAlt:
      'Minimalist flat-lay of crisp white cotton paper, matte black pen, and optical glass loupe',
    sections: [
      {
        heading: 'The Convergence Problem in Modern SERPs',
        paragraphs: [
          'When every team builds briefs by summarizing the same top ten search results, every published article converges on identical subheadings, examples, and conclusions. Index quality filters are explicitly designed to detect and demote redundant synthesis.',
          'The antidote is editorial patience: publish fewer pieces, but anchor each one in material that cannot be assembled by remixing existing ranking pages.',
        ],
      },
      {
        heading: 'Four Sources of Defensible Information Gain',
        paragraphs: [
          'Before drafting a new essay at AnasKoncepts, we verify that it contributes at least one of these verifiable assets.',
        ],
        bullets: [
          'Empirical crawl or log-file observations drawn from real site migrations and audits.',
          'Side-by-side teardowns comparing how Google AI Overviews, Perplexity, and ChatGPT cite the same query cluster.',
          'Reusable technical artifacts such as schema templates, regex filters, or query classification matrices.',
          'Clear counter-arguments backed by edge cases where conventional SEO checklists break down.',
        ],
      },
      {
        heading: 'Writing for Dual Readership',
        paragraphs: [
          'Original reporting does not require academic density. Short paragraphs, concrete verbs, and honest caveats about what did not work earn both human reader trust and repeat crawler priority.',
        ],
      },
    ],
  },
  {
    id: 'schema-jsonld-llm-playbook',
    category: 'Technical SEO',
    date: 'April 2025',
    readTime: '7 min read',
    title: 'Technical Schema Playbook for Machine-Readable Publishing',
    excerpt:
      'Designing interconnected @graph JSON-LD schemas, clean canonical hierarchies, and crawl-budget discipline for modern editorial hubs.',
    topics: ['JSON-LD', 'Crawlability', 'Structured Data'],
    takeaway:
      'Connected @graph schemas eliminate ambiguity around authorship, topical scope, and canonical ownership.',
    image: '/src/assets/images/blog_schema_playbook_1798614858860.jpg',
    imageAlt:
      'Structured modular grid of dark matte slate blocks and violet-tinted frosted glass dividers',
    sections: [
      {
        heading: 'Why Disconnected Snippets Leave Gaps',
        paragraphs: [
          'Many publishing stacks drop separate Article, Breadcrumb, and Organization JSON-LD tags onto a page without linking them. Crawlers see isolated fragments instead of one coherent knowledge graph describing who wrote the work, which publication backs it, and which entities it analyzes.',
          'Switching to a unified @graph array with stable @id URIs binds every node cleanly across your entire site.',
        ],
        codeSnippet: {
          label: 'Unified @graph pattern',
          code: `{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://anaskoncepts.com/#organization",
      "name": "AnasKoncepts",
      "url": "https://anaskoncepts.com"
    },
    {
      "@type": "Article",
      "@id": "https://anaskoncepts.com/essays/schema-playbook#article",
      "headline": "Technical Schema Playbook for Publishing",
      "publisher": { "@id": "https://anaskoncepts.com/#organization" },
      "author": { "@id": "https://anaskoncepts.com/#author" }
    }
  ]
}`,
        },
      },
      {
        heading: 'HTML Delivery and Crawler Hygiene',
        paragraphs: [
          'Structured data cannot rescue fragile rendering. Ensure primary prose, headings, and internal links exist directly in the initial HTML payload rather than waiting for client-only scripts.',
        ],
        bullets: [
          'Keep key evergreen guides within three click depths of your homepage hub.',
          'Audit rendered DOM output alongside raw source to confirm canonical tags never conflict.',
          'Monitor server logs separately for Googlebot, Bingbot, and emerging AI retrieval agents.',
        ],
      },
    ],
  },
  {
    id: 'measuring-ai-visibility',
    category: 'AI Search (GEO)',
    date: 'March 2025',
    readTime: '5 min read',
    title: 'Measuring Share of Model: Tracking Brand Presence in Answer Engines',
    excerpt:
      'A practical framework for auditing prompt clusters, tracking referral traffic from AI surfaces, and connecting citations to reader and pipeline growth.',
    topics: ['Analytics', 'Share of Voice', 'AI Overviews'],
    takeaway:
      'Combine repeatable prompt-cluster citation sampling with AI-referrer and branded-search lift tracking.',
    image: '/src/assets/images/blog_ai_visibility_1798614859133.jpg',
    imageAlt:
      'Architectural white concrete louvers casting rhythmic shadow bands with subtle violet reflection',
    sections: [
      {
        heading: 'Moving Past Raw Click Volume',
        paragraphs: [
          'Zero-click synthesis means many readers encounter your expertise inside an answer panel before ever visiting your site. Relying solely on non-branded organic clicks undercounts real brand exposure and misguides editorial prioritization.',
        ],
      },
      {
        heading: 'A Three-Layer Measurement Matrix',
        paragraphs: [
          'Pair qualitative citation checks with deterministic analytics views so monthly reviews remain grounded in observable data.',
        ],
        bullets: [
          'Prompt sampling: run 30 to 50 representative commercial and informational prompts across engines on a fixed monthly schedule, logging citation presence and framing accuracy.',
          'Referrer segmentation: group sessions arriving from chatgpt.com, perplexity.ai, and copilot.microsoft.com separately inside GA4 to track conversion behavior.',
          'Branded search correlation: compare lifts in branded query impressions against newly published comparison guides and research essays.',
        ],
      },
      {
        heading: 'Prioritizing Pages Worth Updating',
        paragraphs: [
          'When an answer engine cites a competitor on a topic where your documentation is already deeper, the bottleneck is usually structural clarity or missing third-party corroboration—not total word count.',
        ],
      },
    ],
  },
];

export const HERO_METRICS: ProofMetric[] = [
  {
    value: '3.4×',
    label: 'Organic & AI referral lift',
    detail: 'Avg. across audited content hubs (12 mo)',
  },
  {
    value: '45+',
    label: 'Published playbooks',
    detail: 'Technical SEO, entity & GEO essays',
  },
  {
    value: '<0.8s',
    label: 'Page load benchmark',
    detail: 'Lean HTML-first architecture target',
  },
  {
    value: '3 steps',
    label: 'Audit to citation system',
    detail: 'Repeatable editorial & technical loop',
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
