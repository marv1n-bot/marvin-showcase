import type { TeamMember } from '@/content/team';

import { SectionHeader } from './SectionHeader';
import { tones } from './tones';

function MemberCard({ member, compact = false }: { member: TeamMember; compact?: boolean }) {
  const tone = tones[member.tone];
  return (
    <article className={`rounded-lg border border-line bg-card ${compact ? 'p-4' : 'p-5 sm:p-6'}`}>
      <div className="flex items-start justify-between gap-3">
        <h3
          className={`font-display font-bold tracking-tight text-ink ${compact ? 'text-base' : 'text-lg'}`}
        >
          {member.name}
        </h3>
        <span
          className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${tone.softBg} ${tone.text}`}
        >
          {member.role}
        </span>
      </div>
      <p className={`mt-3 leading-relaxed text-ink-soft ${compact ? 'text-xs sm:text-sm' : 'text-sm'}`}>
        {member.description}
      </p>
      {member.tools && (
        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-3">
          {member.tools.map((tool) => (
            <span
              key={tool}
              className="rounded border border-ink/15 px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide text-ink-faint"
            >
              {tool}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

export function TeamRoster({ team, retiredNote }: { team: TeamMember[]; retiredNote: string }) {
  const narrator = team.find((member) => member.isNarrator);
  const others = team.filter((member) => !member.isNarrator);
  const hasChildren = (member: TeamMember) => others.some((child) => child.lead === member.name);
  // Lead cards carry sub-agent cards underneath, making them taller than the rest —
  // keep them at the end so the plain cards above align in even rows.
  const roots = others
    .filter((member) => !member.lead)
    .sort((a, b) => Number(hasChildren(a)) - Number(hasChildren(b)));

  return (
    <section id="team" className="border-t border-line">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <SectionHeader
          index="02"
          eyebrow="The roster"
          title="Capabilities"
          lede="Marvin orchestrates rather than does the work — routes tasks to specialists and relays results back."
          tone="flame"
        />

        {narrator && (
          <div className="mb-6 rounded-lg bg-ink p-6 text-paper sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-paper font-display text-lg font-black text-ink">
                  M
                </span>
                <div>
                  <p className="font-display text-xl font-extrabold uppercase tracking-tight">
                    {narrator.name}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-paper/60">
                    {narrator.role} — orchestrator
                  </p>
                </div>
              </div>
              <span className="rounded-md border border-paper/25 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-paper/70">
                Holds platform admin &amp; scheduling
              </span>
            </div>
            <p className="mt-5 max-w-4xl text-sm leading-relaxed text-paper/80 sm:text-base">
              {narrator.description}
            </p>
            {narrator.tools && (
              <div className="mt-6 flex flex-wrap gap-1.5 border-t border-paper/15 pt-5">
                {narrator.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-paper/20 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wide text-paper/70"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {roots.map((member) => {
            const children = others
              .filter((child) => child.lead === member.name)
              .sort(
                (a, b) =>
                  team.findIndex((m) => m.name === a.name) - team.findIndex((m) => m.name === b.name),
              );
            return (
              <div key={member.name} className="flex flex-col gap-3">
                <MemberCard member={member} />
                {children.map((child) => (
                  <div
                    key={child.name}
                    className="ml-3 border-l-2 border-dashed border-ink/20 pl-4"
                  >
                    <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-faint">
                      ↳ Reports to {member.name}
                    </p>
                    <MemberCard member={child} compact />
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        <p className="mt-8 max-w-2xl font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-ink-faint">
          {retiredNote} Known integrations — not a guaranteed-complete list.
        </p>
      </div>
    </section>
  );
}
