import type { Marvin } from '@/content/team';

import { SectionHeader } from './SectionHeader';

function FlowArrow() {
  return (
    <div className="flex shrink-0 items-center justify-center py-1 sm:py-0">
      <svg
        aria-hidden
        viewBox="0 0 40 12"
        className="h-3 w-8 rotate-90 text-electric sm:rotate-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M0 6h34" />
        <path d="M28 1l7 5-7 5" />
      </svg>
    </div>
  );
}

export function ArchitectureSection({ architecture }: { architecture: Marvin['architecture'] }) {
  return (
    <section id="architecture" className="relative border-t border-line">
      <div className="pointer-events-none absolute inset-0 grid-paper opacity-60" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <SectionHeader
          index="04"
          eyebrow="Under the hood"
          title="Architecture"
          lede="Messages arrive at one edge, get routed by destination and identity, and are handled inside an isolated agent container with its own persistent memory."
          tone="beam"
        />

        <div className="flex flex-col items-stretch sm:flex-row sm:items-stretch">
          {architecture.flow.map((step, index) => (
            <div key={step.label} className="flex flex-1 flex-col items-stretch sm:flex-row sm:items-center">
              <div className="flex-1 rounded-lg border border-line bg-card p-5">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-electric">
                  Step {String(index + 1).padStart(2, '0')}
                </span>
                <p className="mt-2 font-display text-base font-bold leading-tight tracking-tight text-ink">
                  {step.label}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{step.detail}</p>
              </div>
              {index < architecture.flow.length - 1 && <FlowArrow />}
            </div>
          ))}
        </div>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
          {architecture.flowNote}
        </p>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {architecture.points.map((point, index) => (
            <div key={point.title} className="rounded-lg border border-line bg-card p-6">
              <span className="font-display text-3xl font-black leading-none tracking-tight text-beam">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold leading-tight tracking-tight text-ink">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{point.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
