import type { Connector, Tone } from '@/content/team';

import { SectionHeader } from './SectionHeader';
import { tones } from './tones';

const monogramTones: Tone[] = ['electric', 'flame', 'jade', 'plum', 'beam', 'ink'];

export function ConnectorsSection({
  connectors,
  adminTools,
}: {
  connectors: Connector[];
  adminTools: string[];
}) {
  return (
    <section id="connectors" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <SectionHeader
          index="05"
          eyebrow="Reach"
          title="Connectors & MCP servers"
          lede="Marvin and the team reach external services through MCP (Model Context Protocol) tools."
          tone="plum"
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {connectors.map((connector, index) => {
            const tone = tones[monogramTones[index % monogramTones.length]];
            return (
              <article
                key={connector.name}
                className="flex gap-4 rounded-lg border border-line bg-card p-4"
              >
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-md border-2 border-line font-mono text-sm font-bold ${tone.text}`}
                  aria-hidden
                >
                  {connector.monogram}
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wide text-ink">
                    {connector.name}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{connector.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 rounded-lg border border-ink/15 bg-paper-deep p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-faint">
            Admin tooling
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {adminTools.map((tool) => (
              <li
                key={tool}
                className="flex gap-2.5 text-sm leading-relaxed text-ink-soft sm:text-base"
              >
                <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 bg-ink" />
                <span>{tool}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
