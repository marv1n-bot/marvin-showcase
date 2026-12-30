export function CtaSection() {
  return (
    <section id="get-one" className="relative overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute inset-0 grid-paper opacity-[0.12]" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.24em] text-paper/50">
          <span className="font-bold text-paper/80">08</span>
          <span className="h-px w-8 bg-paper/25" aria-hidden />
          Want one?
        </div>
        <h2 className="mt-5 max-w-3xl font-display text-4xl font-black uppercase leading-[0.9] tracking-[-0.025em] sm:text-5xl lg:text-6xl">
          Get your own supervisor agent
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-12">
          <p className="text-base leading-relaxed text-paper/70 sm:text-lg">
            All you need is an always-on computer, laptop, or VM, and an LLM subscription or API key
            — Claude, OpenCode, or another supported provider.
          </p>
          <p className="text-base leading-relaxed text-paper/70 sm:text-lg">
            Head to <span className="font-semibold text-paper">nanoclaw.dev</span>, scroll down to
            “Get started with NanoClaw,” and enter the three commands shown there.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a
            href="https://nanoclaw.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-paper px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition hover:bg-paper-deep"
          >
            Get started at nanoclaw.dev <span aria-hidden>→</span>
          </a>
          <p className="font-display text-base font-medium text-paper/80 sm:text-lg">
            Get to know your agent, and build from there...
          </p>
        </div>
      </div>
    </section>
  );
}
