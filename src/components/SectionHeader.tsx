import type { Tone } from '@/content/team';

import { tones } from './tones';

export function SectionHeader({
  index,
  eyebrow,
  title,
  lede,
  tone = 'electric',
}: {
  index: string;
  eyebrow: string;
  title: string;
  lede?: string;
  tone?: Tone;
}) {
  return (
    <div className="mb-12 max-w-3xl sm:mb-16">
      <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em]">
        <span className={`font-bold ${tones[tone].text}`}>{index}</span>
        <span className="h-px w-8 bg-ink/20" aria-hidden />
        <span className="text-ink-faint">{eyebrow}</span>
      </div>
      <h2 className="mt-5 font-display text-4xl font-black uppercase leading-[0.9] tracking-[-0.025em] text-ink sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {lede && <p className="mt-5 text-base leading-relaxed text-ink-soft sm:text-lg">{lede}</p>}
    </div>
  );
}
