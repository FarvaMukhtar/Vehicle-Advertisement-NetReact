import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLenis } from './LenisProvider';

const links = [
  ['Story', '#story'],
  ['Amenities', '#amenities'],
  ['Residences', '#residences'],
  ['Location', '#location'],
  ['Gallery', '#gallery'],
];

export default function Navigation() {
  const lenis = useLenis();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setOpen(false);
    const target = document.querySelector(href);
    if (!target) return;

    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.35 });
      return;
    }

    target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-bone transition-all duration-500 ${
        scrolled ? 'bg-charcoal/85 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="section-shell flex h-[var(--header-height)] items-center justify-between border-b border-white/15">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            scrollTo('#top');
          }}
          className="font-display text-2xl tracking-[0.18em]"
          aria-label="Aurelia home"
        >
          AURELIA
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {links.map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={(event) => {
                event.preventDefault();
                scrollTo(href);
              }}
              className="eyebrow text-[0.6rem] text-bone/70 transition-colors hover:text-bone"
            >
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#enquire"
          onClick={(event) => {
            event.preventDefault();
            scrollTo('#enquire');
          }}
          className="hidden border border-gold/70 px-5 py-2.5 text-[0.62rem] font-semibold tracking-[0.2em] uppercase transition hover:bg-gold hover:text-charcoal sm:block"
        >
          Private viewing
        </a>

        <button
          type="button"
          className="grid size-10 place-items-center lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div
        className={`overflow-hidden bg-charcoal/95 backdrop-blur-xl transition-[max-height] duration-500 lg:hidden ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <nav className="section-shell flex flex-col py-6">
          {[...links, ['Enquire', '#enquire']].map(([label, href]) => (
            <a
              key={label}
              href={href}
              onClick={(event) => {
                event.preventDefault();
                scrollTo(href);
              }}
              className="border-b border-white/10 py-4 text-sm tracking-[0.15em] uppercase"
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
