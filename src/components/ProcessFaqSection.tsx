import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS, PROCESS_STEPS } from '../data/content';

export function ProcessFaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="process"
      className="bg-surface py-16 md:py-24 border-b border-hairline"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-brand mb-2">
            Process &amp; FAQ
          </p>
          <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-obsidian">
            How search visibility compounds
          </h2>
          <p className="mt-3 text-base text-ink-muted leading-relaxed">
            A clear three-step loop applied across technical audits, schema
            migrations, and editorial publications.
          </p>
        </div>

        {/* 3 Clear Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mb-16 md:mb-20">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.index}
              className="rounded-2xl bg-white border border-hairline p-6 md:p-7 flex flex-col justify-between gap-6"
            >
              <div>
                <p className="font-mono text-xs font-medium text-brand tabular-nums mb-4">
                  Step {step.index}
                </p>
                <h3 className="font-display text-xl font-semibold tracking-tight text-obsidian mb-2.5">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-[1.65] text-ink-muted">
                  {step.description}
                </p>
              </div>
              <p className="pt-4 border-t border-hairline text-xs font-medium text-obsidian">
                {step.outcome}
              </p>
            </div>
          ))}
        </div>

        {/* Hairline FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-semibold tracking-tight text-obsidian">
              Common questions
            </h3>
            <p className="mt-2 text-sm text-ink-muted leading-relaxed">
              Quick context on what AnasKoncepts covers and how editorial or SEO
              collaborations work.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-hairline">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question} className="border-b border-hairline">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    <span className="font-display text-[17px] font-medium text-obsidian group-hover:text-brand transition-colors">
                      {item.question}
                    </span>
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-ink-muted group-hover:text-brand shrink-0 transition-colors">
                      {isOpen ? (
                        <Minus size={18} strokeWidth={1.8} />
                      ) : (
                        <Plus size={18} strokeWidth={1.8} />
                      )}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-6 pr-8 text-[15px] leading-[1.68] text-ink-muted max-w-[65ch]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
