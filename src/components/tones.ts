import type { Tone } from '@/content/team';

export const tones: Record<
  Tone,
  { text: string; bg: string; softBg: string; border: string }
> = {
  ink: { text: 'text-ink', bg: 'bg-ink', softBg: 'bg-paper-deep', border: 'border-ink' },
  electric: { text: 'text-electric', bg: 'bg-electric', softBg: 'bg-electric-soft', border: 'border-electric' },
  flame: { text: 'text-flame', bg: 'bg-flame', softBg: 'bg-flame-soft', border: 'border-flame' },
  beam: { text: 'text-beam', bg: 'bg-beam', softBg: 'bg-beam-soft', border: 'border-beam' },
  jade: { text: 'text-jade', bg: 'bg-jade', softBg: 'bg-jade-soft', border: 'border-jade' },
  plum: { text: 'text-plum', bg: 'bg-plum', softBg: 'bg-plum-soft', border: 'border-plum' },
};
