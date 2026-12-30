import {
  BarChart3,
  Code2,
  Compass,
  FileText,
  Layers,
} from 'lucide-react';
import { CAPABILITIES, CapabilityItem } from '../data/content';

function CapabilityIcon({ iconKey }: { iconKey: CapabilityItem['iconKey'] }) {
  const iconProps = { size: 20, strokeWidth: 1.75, 'aria-hidden': true as const };
  switch (iconKey) {
    case 'compass':
      return <Compass {...iconProps} />;
    case 'code':
      return <Code2 {...iconProps} />;
    case 'layers':
      return <Layers {...iconProps} />;
    case 'file':
      return <FileText {...iconProps} />;
    case 'chart':
      return <BarChart3 {...iconProps} />;
  }
}

export function CapabilitiesBento() {
  return (
    <section
      id="capabilities"
      className="bg-canvas py-16 md:py-24 border-b border-hairline"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-brand mb-2">Capabilities</p>
          <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.6rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-obsidian">
            Where search engineering meets editorial craft
          </h2>
          <p className="mt-3 text-base text-ink-muted leading-relaxed">
            Five focused disciplines spanning clean crawlable markup, connected
            structured data, and high-information-gain publishing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {CAPABILITIES.map((item) => {
            const isWide = item.colSpan === 'wide';
            return (
              <div
                key={item.id}
                className={`group rounded-2xl p-6 md:p-8 flex flex-col justify-between gap-8 border transition-[border-color,transform] duration-200 hover:-translate-y-[2px] ${
                  isWide
                    ? 'md:col-span-2 bg-obsidian text-white border-hairline-dark hover:border-brand/70'
                    : 'bg-surface text-obsidian border-hairline hover:border-brand/40'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span
                      className={`inline-flex items-center justify-center w-11 h-11 rounded-xl ${
                        isWide
                          ? 'bg-brand/25 text-[#ECCBB9]'
                          : 'bg-white text-brand border border-hairline'
                      }`}
                    >
                      <CapabilityIcon iconKey={item.iconKey} />
                    </span>

                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isWide ? 'text-white/60' : 'text-ink-muted'
                      }`}
                    >
                      {item.index}
                    </span>
                  </div>

                  <h3
                    className={`font-display text-xl md:text-2xl font-semibold tracking-[-0.015em] mb-3 ${
                      isWide ? 'text-white' : 'text-obsidian'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`text-[15px] leading-[1.65] max-w-[54ch] ${
                      isWide ? 'text-white/75 tracking-[0.005em]' : 'text-ink-muted'
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t text-xs font-medium flex items-center justify-between gap-3 ${
                    isWide
                      ? 'border-white/12 text-[#ECCBB9]'
                      : 'border-hairline text-ink-muted'
                  }`}
                >
                  <span>Deliverable</span>
                  <span
                    className={
                      isWide ? 'text-white/90 text-right' : 'text-obsidian text-right'
                    }
                  >
                    {item.deliverable}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
