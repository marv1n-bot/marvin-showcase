import type { ChangelogGroup } from '@/content/team';

import { SectionHeader } from './SectionHeader';

export function ChangelogSection({ changelog }: { changelog: ChangelogGroup[] }) {
  return (
    <section id="changelog" className="border-t border-line bg-card">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <SectionHeader
          index="06"
          eyebrow="Log"
          title="Changelog"
          lede="What changed, when — plain descriptions, newest first."
          tone="electric"
        />

        <ol className="border-t border-line">
          {changelog.map((group) => (
            <li
              key={`${group.date}-${group.title}`}
              className="grid grid-cols-1 gap-2 border-b border-line py-7 sm:grid-cols-[8rem_1fr] sm:gap-8 lg:grid-cols-[10rem_1fr]"
            >
              <div className="flex items-start gap-2.5">
                <span aria-hidden className="mt-1.5 h-2 w-2 shrink-0 bg-electric" />
                <time className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                  {group.date}
                </time>
              </div>
              <div>
                <h3 className="font-display text-lg font-bold leading-tight tracking-tight text-ink sm:text-xl">
                  {group.title}
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {group.entries.map((entry) => (
                    <li key={entry} className="text-sm leading-relaxed text-ink-soft">
                      {entry}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
