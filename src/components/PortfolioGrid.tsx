import type { PortfolioItem } from '@/content/team';

import { SectionHeader } from './SectionHeader';
import { tones } from './tones';

export function PortfolioGrid({ portfolio }: { portfolio: PortfolioItem[] }) {
  return (
    <section id="portfolio" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <SectionHeader
          index="07"
          eyebrow="Greatest hits"
          title="Things the team has built"
          lede="Side projects the team runs or maintains — each with its own site, repo, or piece of hardware."
          tone="flame"
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {portfolio.map((item) => {
            const tone = tones[item.tone];
            const isExternal = item.href.startsWith('http');
            return (
              <a
                key={item.name}
                href={item.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                className="group flex flex-col rounded-lg border border-line bg-card p-6 transition hover:border-ink/40"
              >
                <div className="flex items-center justify-between gap-4">
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${tone.softBg} ${tone.text}`}
                  >
                    {item.tag}
                  </span>
                  <span
                    aria-hidden
                    className={`font-mono text-sm transition group-hover:translate-x-0.5 ${tone.text}`}
                  >
                    →
                  </span>
                </div>
                <h3 className="mt-5 font-display text-2xl font-extrabold uppercase leading-none tracking-tight text-ink">
                  {item.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{item.description}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
                  {item.linkLabel}
                  <span aria-hidden className="transition group-hover:translate-x-0.5">
                    →
                  </span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
