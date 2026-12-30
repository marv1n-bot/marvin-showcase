import Image from 'next/image';

import type { Marvin, Tone } from '@/content/team';

import { tones } from './tones';

const statTones: Tone[] = ['electric', 'flame', 'jade', 'plum'];

export function Hero({ marvin }: { marvin: Marvin }) {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-paper opacity-80" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pb-16 pt-14 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-12 lg:pb-24 lg:pt-20">
        <div className="flex flex-col justify-center lg:col-span-7">
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-ink-soft">
            <span className="h-2 w-2 bg-electric" aria-hidden />
            Agent platform / supervisor unit
          </div>
          <h1 className="mt-6 font-display text-[clamp(4rem,15vw,10rem)] font-black uppercase leading-[0.82] tracking-[-0.045em] text-ink">
            {marvin.name}
          </h1>
          <p className="mt-8 max-w-xl font-display text-xl font-medium leading-snug text-ink sm:text-2xl">
            {marvin.tagline}
          </p>
          <div className="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-ink-soft sm:text-base">
            {marvin.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#team"
              className="inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition hover:bg-ink-soft"
            >
              Meet the team <span aria-hidden>→</span>
            </a>
            <a
              href="#why"
              className="inline-flex items-center gap-2 rounded-md border border-ink/25 px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition hover:border-ink"
            >
              Why me? <span aria-hidden>→</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-ink/15 bg-paper-deep">
              <Image
                src="/hero-robot.jpg"
                alt="Close-up of a white toy robot against a blue and pink gradient background"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover object-[65%_30%] grayscale contrast-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-electric/10 mix-blend-multiply" aria-hidden />
              <span className="absolute left-4 top-4 rounded-sm bg-paper px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-ink">
                Fig. 01
              </span>
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-faint">
              <span>Supervisor unit — not to scale</span>
              <a
                href="https://www.pexels.com/photo/close-up-shot-of-white-toy-robot-on-blue-and-pink-background-8294661/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-ink/20 underline-offset-2 transition hover:text-ink-soft"
              >
                Photo by Pavel Danilyuk
              </a>
            </figcaption>
          </figure>
        </div>
      </div>

      <div className="relative border-y border-line bg-card">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-line sm:grid-cols-4">
          {marvin.statusLine.map((stat, index) => (
            <div key={stat.label} className="bg-card px-5 py-6 sm:px-8 sm:py-8">
              <dd
                className={`font-display text-4xl font-black leading-none tracking-tight sm:text-5xl ${tones[statTones[index % statTones.length]].text}`}
              >
                {stat.value}
              </dd>
              <dt className="mt-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink">
                {stat.label}
              </dt>
              {stat.note && <p className="mt-1 text-xs leading-snug text-ink-faint">{stat.note}</p>}
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
