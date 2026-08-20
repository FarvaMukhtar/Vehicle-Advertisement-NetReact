export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-charcoal py-10 text-bone/45">
      <div className="section-shell flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-4xl font-bold tracking-[0.14em] text-bone">CHAUDARY MOTORS</p>
          <p className="mt-2 text-[0.6rem] tracking-[0.2em] uppercase">Nowshera Road · Gujranwala</p>
          <div className="mt-4 flex flex-col gap-1 text-[0.72rem] tracking-[0.08em] text-bone/70">
            <a href="tel:+923006488169" className="hover:text-gold">0300 6488169</a>
            <a href="tel:+923006451996" className="hover:text-gold">0300 6451996</a>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-7 gap-y-3 text-[0.58rem] tracking-[0.14em] uppercase">
          <a href="#story" className="hover:text-bone">
            About
          </a>
          <a href="#residences" className="hover:text-bone">
            Inventory
          </a>
          <a href="#location" className="hover:text-bone">
            Location
          </a>
          <span>© {new Date().getFullYear()} Chaudary Motors</span>
        </div>
      </div>
    </footer>
  );
}
