import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_MEDIA, HERO_METRICS } from '../data/content';
import { EditorialImage } from './EditorialImage';

export function Hero() {
  return (
    <section
      id="top"
      className="relative bg-canvas pt-10 pb-16 md:pt-16 md:pb-24 border-b border-hairline"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-6 flex flex-col justify-center min-w-0">
            <h1 className="font-display text-[clamp(2.05rem,4vw,3.3rem)] leading-[1.08] tracking-[-0.03em] font-semibold text-obsidian mb-6">
              A 100 speed score and a high DA won&apos;t save a weak page.
            </h1>

            <p className="text-[16px] md:text-[17px] leading-[1.65] text-ink-muted max-w-[54ch] mb-8">
              Speed scores and authority scores are easy to measure, so
              marketers often obsess over them. Here I share what I think about
              SEO, AI search and performance marketing.{' '}
              <strong className="font-bold text-obsidian">
                I might be wrong, but I&apos;ll keep testing and learning.
              </strong>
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

          {/* Right Portrait Intro Card */}
          <div className="lg:col-span-6 min-w-0 flex">
            <a
              href="#about"
              className="group relative w-full min-h-[320px] sm:min-h-[360px] lg:min-h-full aspect-square sm:aspect-[4/3] lg:aspect-auto rounded-2xl overflow-hidden bg-obsidian text-left border border-hairline focus-visible:outline-2 focus-visible:outline-offset-2"
              aria-label="I'm Anas K — jump to About section"
            >
              <EditorialImage
                src={HERO_MEDIA.src}
                alt={HERO_MEDIA.alt}
                fallbackLabel="I'm Anas K"
                className="w-full h-full object-cover object-[50%_18%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0B10]/85 via-[#0B0B10]/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7 flex items-center justify-between gap-3">
                <h2 className="font-display text-2xl md:text-[28px] font-semibold leading-tight text-white">
                  I&apos;m Anas K
                </h2>
                <ArrowUpRight
                  size={22}
                  strokeWidth={2}
                  className="text-white/85 group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                  aria-hidden="true"
                />
              </div>
            </a>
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
