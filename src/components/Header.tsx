import { useEffect, useRef, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import Logo from './Logo';
import { NAV_LINKS, SITE } from '@/data/site';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_1px_0_0_rgba(18,52,107,0.08),0_8px_24px_-12px_rgba(18,52,107,0.18)]' : 'border-b border-blue-50'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo onClick={closeMenu} />

        <nav className="hidden items-center gap-2.5 lg:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="focus-ring relative rounded-lg px-3.5 py-2 text-[15px] font-semibold text-ink/80 transition-colors after:absolute after:inset-x-3.5 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-royal after:transition-transform after:duration-300 hover:text-navy hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
          <a
            href={SITE.telHref}
            className="focus-ring ml-4 inline-flex items-center gap-2 rounded-full bg-royal px-6 py-3 text-[15px] font-bold text-white shadow-md shadow-royal/25 transition-all hover:-translate-y-0.5 hover:bg-royal-dark hover:shadow-lg"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Now
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden" ref={menuRef}>
          <a
            href={SITE.telHref}
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-royal px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-royal/25"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="hidden xs:inline">Call Now</span>
            <span className="sr-only">Call Now</span>
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-100 bg-white text-navy shadow-sm transition-colors hover:bg-sky-light"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-blue-50 bg-white shadow-lg lg:hidden"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 pb-5 pt-3 sm:px-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="focus-ring rounded-xl px-4 py-3.5 text-base font-semibold text-ink transition-colors hover:bg-sky-light hover:text-navy"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
