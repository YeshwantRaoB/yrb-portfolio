import { useEffect, useState } from 'react';
import { FiArrowUpRight, FiMenu, FiX } from 'react-icons/fi';
import { navItems, profile } from '../data/portfolio';

const sectionIds = navItems.map((item) => item.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
      const marker = window.scrollY + 140;
      let current = '';
      sectionIds.forEach((id) => {
        const element = document.getElementById(id);
        if (element && element.offsetTop <= marker) current = id;
      });
      setActive(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-line bg-paper/90 backdrop-blur-md'
          : 'border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[68px] w-full max-w-shell items-center justify-between px-6 sm:px-8"
      >
        <a href="#top" className="flex items-center gap-3" onClick={closeMenu}>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-md bg-ink font-mono text-xs font-semibold tracking-tight text-accent"
          >
            YR
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-medium tracking-tight">{profile.name}</span>
            <span className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.16em] text-muted sm:block">
              Software · IT infra · ERP
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          <ul className="flex items-center gap-7">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'location' : undefined}
                  className={`relative py-1 text-sm font-medium transition-colors ${
                    active === item.id ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-ink transition-all duration-300 ${
                      active === item.id ? 'w-full' : 'w-0'
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-ink px-4 py-2 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
          >
            Résumé <FiArrowUpRight aria-hidden="true" className="text-base" />
          </a>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors hover:border-ink lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <FiX aria-hidden="true" className="text-xl" /> : <FiMenu aria-hidden="true" className="text-xl" />}
        </button>
      </nav>

      {menuOpen && (
        <div id="mobile-menu" className="border-t border-line bg-paper lg:hidden">
          <ul className="mx-auto flex w-full max-w-shell flex-col px-6 py-2 sm:px-8">
            {navItems.map((item) => (
              <li key={item.id} className="border-b border-line last:border-b-0">
                <a
                  href={`#${item.id}`}
                  onClick={closeMenu}
                  className="flex items-center justify-between py-4 text-lg font-medium tracking-tight"
                >
                  {item.label}
                  <span aria-hidden="true" className="font-mono text-xs text-muted">
                    /{item.id}
                  </span>
                </a>
              </li>
            ))}
            <li className="py-4">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-medium text-paper"
              >
                View résumé <FiArrowUpRight aria-hidden="true" className="text-base" />
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
