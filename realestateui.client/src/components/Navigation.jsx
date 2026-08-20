import { useEffect, useState } from 'react';
import { Menu, X, Gauge } from 'lucide-react';
import { useLenis } from './LenisProvider';

const links = [
  ['About', '#story'],
  ['Brands', '#amenities'],
  ['Inventory', '#residences'],
  ['Experience', '#gallery'],
  ['Location', '#location'],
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
        scrolled ? 'border-b border-white/10 bg-charcoal/90 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="section-shell flex h-[var(--header-height)] items-center justify-between border-b border-white/15">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            scrollTo('#top');
          }}
          className="flex items-center gap-3"
          aria-label="Chaudary Motors home"
        >
          <span className="grid size-9 place-items-center rounded-full border border-gold/70 text-gold">
            <Gauge size={18} />
          </span>
          <span>
            <strong className="font-display block text-xl leading-none tracking-[0.12em]">CHAUDARY</strong>
            <small className="block text-[0.48rem] tracking-[0.28em] text-bone/55">MOTORS</small>
          </span>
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
          open ? 'max-h-[28rem]' : 'max-h-0'
        }`}
      >
        <nav className="section-shell flex flex-col py-6">
          {links.map(([label, href]) => (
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
