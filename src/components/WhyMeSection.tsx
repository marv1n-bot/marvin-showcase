import type { ValueProp } from '@/content/team';

import { SectionHeader } from './SectionHeader';
import { tones } from './tones';

export function WhyMeSection({ values }: { values: ValueProp[] }) {
  return (
    <section id="why" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <SectionHeader
          index="01"
          eyebrow="The pitch"
          title="Why me?"
          lede="What a private, always-on agent team does that a generic assistant can’t."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => {
            const tone = tones[value.tone];
            return (
              <article
                key={value.title}
                className="flex flex-col rounded-lg border border-line bg-card p-6"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className={`font-mono text-xs font-bold ${tone.text}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={`h-2 w-10 rounded-full ${tone.bg}`} aria-hidden />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold leading-tight tracking-tight text-ink">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{value.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
