import { useLayoutEffect, useRef, useState } from 'react';
import { Fuel, Gauge, Settings2 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const vehicles = [
  {
    brand: 'Toyota',
    model: 'Fortuner Legender',
    year: '2024',
    price: 'PKR 21.8M',
    mileage: '4,200 km',
    engine: '2.8L Diesel',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1400&q=88',
  },
  {
    brand: 'Toyota',
    model: 'Land Cruiser V8',
    year: '2022',
    price: 'PKR 72.5M',
    mileage: '18,500 km',
    engine: '4.6L V8',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1400&q=88',
  },
  {
    brand: 'BMW',
    model: 'X5 xDrive40i',
    year: '2023',
    price: 'PKR 48.9M',
    mileage: '9,700 km',
    engine: '3.0L Turbo',
    transmission: 'Automatic',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=88',
  },
  {
    brand: 'Audi',
    model: 'A6 S line',
    year: '2023',
    price: 'PKR 41.5M',
    mileage: '7,900 km',
    engine: '2.0L TFSI',
    transmission: 'S tronic',
    image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1400&q=88',
  },
];

const filters = ['All', 'Toyota', 'BMW', 'Audi'];

export default function Residences() {
  const [filter, setFilter] = useState('All');
  const sectionRef = useRef(null);
  const filtered = filter === 'All' ? vehicles : vehicles.filter((vehicle) => vehicle.brand === filter);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        '.vehicle-card',
        { opacity: 0, y: 36 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%' },
        },
      );
    }, sectionRef);
    return () => context.revert();
  }, [filter]);

  return (
    <section id="residences" ref={sectionRef} className="bg-[#edf2f1] py-28 text-ink md:py-40">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-[#2b8f89]">03 — Curated inventory</p>
            <h2 className="font-display mt-4 text-6xl leading-[0.86] font-bold uppercase md:text-8xl">
              Choose your
              <br />
              next drive.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-ink/55">
            Every vehicle is carefully sourced, mechanically inspected and presented with a transparent
            history—so you can buy with complete confidence.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap gap-3 border-y border-ink/10 py-5">
          {filters.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-full px-6 py-3 text-[0.65rem] font-bold tracking-[0.14em] uppercase transition ${
                filter === item ? 'bg-ink text-gold' : 'border border-ink/15 text-ink/55 hover:border-ink/40'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filtered.map((vehicle) => (
            <article key={vehicle.model} className="vehicle-card group overflow-hidden rounded-2xl border border-ink/10 bg-white">
              <div className="relative aspect-[1.55] overflow-hidden bg-sand">
                <img
                  src={vehicle.image}
                  alt={`${vehicle.brand} ${vehicle.model}`}
                  className="car-image size-full object-cover group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute top-5 left-5 rounded-full bg-charcoal/80 px-4 py-2 text-[0.58rem] font-bold tracking-[0.14em] text-bone uppercase backdrop-blur">
                  {vehicle.year} · Available
                </span>
              </div>
              <div className="p-6 md:p-8">
                <p className="eyebrow text-[#2b8f89]">{vehicle.brand}</p>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <h3 className="font-display text-4xl font-bold uppercase md:text-5xl">{vehicle.model}</h3>
                  <strong className="shrink-0 text-sm">{vehicle.price}</strong>
                </div>
                <div className="mt-7 grid grid-cols-3 border-t border-ink/10 pt-5 text-[0.62rem] text-ink/50">
                  <span className="flex items-center gap-2"><Gauge size={14} /> {vehicle.mileage}</span>
                  <span className="flex items-center justify-center gap-2"><Fuel size={14} /> {vehicle.engine}</span>
                  <span className="flex items-center justify-end gap-2"><Settings2 size={14} /> {vehicle.transmission}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
