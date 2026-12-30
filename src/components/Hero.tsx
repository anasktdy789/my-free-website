import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { BlogPost, HERO_MEDIA, HERO_METRICS } from '../data/content';
import { EditorialImage } from './EditorialImage';

interface HeroProps {
  featuredPost: BlogPost;
  onOpenPost: (post: BlogPost) => void;
}

export function Hero({ featuredPost, onOpenPost }: HeroProps) {
  return (
    <section
      id="top"
      className="relative bg-canvas pt-10 pb-16 md:pt-16 md:pb-24 border-b border-hairline"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 flex flex-col justify-center min-w-0">
            <p className="text-sm font-medium text-brand mb-4 tracking-tight">
              Technical SEO &amp; AI Search Publication
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.6vw,3.75rem)] leading-[1.06] tracking-[-0.03em] font-semibold text-obsidian mb-6">
              Field notes on search architecture and AI discovery.
            </h1>

            <p className="text-[16px] md:text-[17px] leading-[1.65] text-ink-muted max-w-[54ch] mb-8">
              AnasKoncepts publishes research-driven essays on Technical SEO,
              entity graphs, and how modern brands earn lasting citations across
              Google AI Overviews, Perplexity, and ChatGPT Search.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#insights"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm font-medium text-white bg-brand hover:bg-brand-hover rounded-lg transition-[background-color,transform] duration-150 active:translate-y-[1px] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span>Read Latest Essays</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 text-sm font-medium text-obsidian bg-white border border-hairline hover:border-obsidian/30 hover:bg-surface rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Start a Conversation
              </a>
            </div>
          </div>

          {/* Right Visual Showcase Column */}
          <div className="lg:col-span-6 min-w-0 flex">
            <button
              type="button"
              onClick={() => onOpenPost(featuredPost)}
              className="group relative w-full min-h-[300px] sm:min-h-[360px] lg:min-h-full aspect-[4/3] lg:aspect-auto rounded-2xl overflow-hidden bg-obsidian text-left border border-hairline cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2"
              aria-label={`Read featured essay: ${featuredPost.title}`}
            >
              <EditorialImage
                src={HERO_MEDIA.src}
                alt={HERO_MEDIA.alt}
                fallbackLabel="Featured Essay"
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0B10]/90 via-[#0B0B10]/30 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7 flex flex-col gap-2">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-white/80">
                  <span>Featured Essay</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredPost.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{featuredPost.readTime}</span>
                </div>

                <h2 className="font-display text-xl md:text-2xl font-semibold leading-snug text-white max-w-[34ch]">
                  {featuredPost.title}
                </h2>

                <span className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#DDD6FE] group-hover:text-white transition-colors">
                  <span>Open reader</span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={2}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Full-Width Key Proof Strip Below Split */}
        <div className="mt-12 md:mt-16 pt-8 border-t border-hairline grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="min-w-0">
              <p className="font-display text-2xl md:text-[28px] font-semibold tracking-tight text-obsidian tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-medium text-obsidian">
                {metric.label}
              </p>
              <p className="mt-0.5 text-xs text-ink-muted leading-relaxed">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
