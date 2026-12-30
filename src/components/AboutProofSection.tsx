import { PROOF_HIGHLIGHTS } from '../data/content';

export function AboutProofSection() {
  return (
    <section
      id="about"
      className="bg-obsidian text-white py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 min-w-0">
            <p className="text-sm font-medium text-[#DFAC95] mb-3 tracking-[0.01em]">
              About AnasKoncepts
            </p>
            <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-semibold leading-[1.12] tracking-[-0.02em] text-white mb-5">
              Built for editorial clarity in an era of synthetic noise.
            </h2>
            <p className="text-[16px] leading-[1.7] text-white/75 tracking-[0.008em] max-w-[54ch] mb-4">
              Search discovery has moved beyond matching exact keywords across
              ten blue links. Modern buyers encounter brands inside synthesized
              answers, verify credibility through corroborating sources, and
              reward publishers who share first-hand evidence.
            </p>
            <p className="text-[16px] leading-[1.7] text-white/75 tracking-[0.008em] max-w-[54ch]">
              AnasKoncepts exists to document what holds up under scrutiny—pairing
              clean HTML delivery, connected structured data, and original
              research notes that serve human readers first and answer engines
              second.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 min-w-0">
            {PROOF_HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-obsidian-surface border border-hairline-dark p-6"
              >
                <p className="font-display text-3xl md:text-[34px] font-semibold tracking-tight text-[#DFAC95] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-2 text-sm font-medium text-white tracking-[0.01em]">
                  {item.label}
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-white/65">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
