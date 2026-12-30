export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-10 lg:px-12">
        <div>
          <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-ink">
            Marvin
          </p>
          <p className="mt-2 text-sm text-ink-soft">
            Supervisor agent, personal NanoClaw instance. Not a general-purpose product.
          </p>
        </div>
        <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-ink-faint">
          Built and maintained by the team it describes.
          <br />
          Business mode available on request.
        </p>
      </div>
    </footer>
  );
}
