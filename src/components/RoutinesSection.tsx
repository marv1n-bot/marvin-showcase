import type { RoutineGroup } from '@/content/team';

import { SectionHeader } from './SectionHeader';
import { tones } from './tones';

export function RoutinesSection({ routines }: { routines: RoutineGroup[] }) {
  return (
    <section id="routines" className="border-t border-line bg-card">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <SectionHeader
          index="03"
          eyebrow="On autopilot"
          title="Routines"
          lede="Scheduled passes that run without being asked — cadence and purpose only, details kept private."
          tone="jade"
        />

        <div className="flex flex-col gap-12">
          {routines.map((group, groupIndex) => {
            const tone = tones[group.tone];
            return (
              <div
                key={group.label}
                className="grid grid-cols-1 gap-6 border-t border-line pt-8 lg:grid-cols-12 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
                    <span className={`font-bold ${tone.text}`}>
                      {String(groupIndex + 1).padStart(2, '0')}
                    </span>
                    <span className="h-px w-6 bg-ink/20" aria-hidden />
                    <span className="text-ink-faint">{group.routines.length} routines</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
                    {group.label}
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-soft">
                    {group.blurb}
                  </p>
                </div>

                <ul className="lg:col-span-8">
                  {group.routines.map((routine, routineIndex) => (
                    <li
                      key={routine.name}
                      className={`grid grid-cols-1 gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6 ${
                        routineIndex === 0 ? 'pt-0' : 'border-t border-line'
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.12em] ${tone.text} sm:pt-0.5`}
                      >
                        {routine.cadence}
                      </span>
                      <div>
                        <h4 className="font-display text-base font-bold tracking-tight text-ink">
                          {routine.name}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                          {routine.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
