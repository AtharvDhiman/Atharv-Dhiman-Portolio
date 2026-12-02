import React, { useRef } from 'react';

const NAV_LINKS = [
  { href: '#works', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#boundary', label: 'Live models' },
  { href: '#playground', label: 'Playground' },
  { href: '/lab', label: 'Lab' },
];

export function Navbar() {
  const menuRef = useRef<HTMLDetailsElement>(null);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-stroke/90 bg-surface/90 backdrop-blur-lg">
      <nav aria-label="Portfolio" className="editorial-wrap flex min-h-[4.25rem] items-center justify-between gap-4">
        <a href="#hero" onClick={closeMenu} className="inline-flex shrink-0 items-center gap-2.5 text-text-primary">
          <span aria-hidden="true" className="grid size-8 place-items-center rounded-md bg-accent font-display text-lg text-on-accent">
            AD
          </span>
          <span className="text-sm font-semibold">Atharv Dhiman</span>
        </a>

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {NAV_LINKS.map(({ href, label }) => (
            <a key={href} href={href} className="whitespace-nowrap text-sm text-muted hover:text-accent hover:underline underline-offset-4">
              {label}
            </a>
          ))}
        </div>

        <div className="hidden lg:block">
          <a href="#contact" className="editorial-button">
            Contact <span aria-hidden="true">↗</span>
          </a>
        </div>

        <details
          ref={menuRef}
          className="relative lg:hidden"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && menuRef.current?.open) {
              closeMenu();
              menuRef.current?.querySelector('summary')?.focus();
            }
          }}
        >
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-md border border-stroke bg-surface px-3 py-2 text-sm font-semibold text-accent [&::-webkit-details-marker]:hidden">
            Menu <span aria-hidden="true">+</span>
          </summary>
          <div className="paper-card absolute right-0 top-[calc(100%+0.75rem)] grid min-w-48 gap-1 rounded-xl border border-stroke bg-surface p-2">
            {[...NAV_LINKS, { href: '#contact', label: 'Contact' }].map(({ href, label }) => (
              <a key={href} href={href} onClick={closeMenu} className="rounded-md px-3 py-2 text-sm text-text-primary hover:bg-tint">
                {label}
              </a>
            ))}
          </div>
        </details>
      </nav>
    </header>
  );
}

