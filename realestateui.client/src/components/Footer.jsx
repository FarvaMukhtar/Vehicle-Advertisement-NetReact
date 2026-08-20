export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal py-10 text-bone/45">
      <div className="section-shell flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-4xl tracking-[0.14em] text-bone">AURELIA</p>
          <p className="mt-2 text-[0.6rem] tracking-[0.2em] uppercase">Private residences · Islamabad</p>
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-3 text-[0.58rem] tracking-[0.14em] uppercase">
          <a href="#story" className="hover:text-bone">
            About
          </a>
          <a href="#residences" className="hover:text-bone">
            Residences
          </a>
          <a href="#enquire" className="hover:text-bone">
            Contact
          </a>
          <span>© {new Date().getFullYear()} Aurelia</span>
        </div>
      </div>
    </footer>
  );
}
