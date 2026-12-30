const links = [
  { href: '#why', index: '01', label: 'Pitch' },
  { href: '#team', index: '02', label: 'Roster' },
  { href: '#routines', index: '03', label: 'Routines' },
  { href: '#architecture', index: '04', label: 'Architecture' },
  { href: '#connectors', index: '05', label: 'Connectors' },
  { href: '#changelog', index: '06', label: 'Changelog' },
  { href: '#portfolio', index: '07', label: 'Work' },
];

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 px-6 sm:px-10 lg:px-12">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-sm bg-ink font-display text-xs font-black text-paper">
            M
          </span>
          <span className="font-display text-sm font-extrabold uppercase tracking-[0.22em] text-ink">
            Marvin
          </span>
        </a>

        <nav aria-label="Sections" className="hidden items-center gap-6 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group flex items-baseline gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft transition hover:text-ink"
            >
              <span className="text-[9px] text-ink-faint">{link.index}</span>
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#get-one"
          className="hidden rounded-md bg-ink px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-paper transition hover:bg-ink-soft sm:inline-flex"
        >
          Get one →
        </a>
      </div>
    </header>
  );
}
