import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const residences = [
  { id: '1BR', name: 'The Atelier', area: '980 sq ft', beds: '1', baths: '1.5', price: 'PKR 6.8 Cr', rooms: 3 },
  { id: '2BR', name: 'The Gallery', area: '1,640 sq ft', beds: '2', baths: '2.5', price: 'PKR 9.6 Cr', rooms: 4 },
  { id: '3BR', name: 'The Residence', area: '2,480 sq ft', beds: '3', baths: '3.5', price: 'PKR 14.2 Cr', rooms: 5 },
  {
    id: 'Penthouse',
    name: 'The Horizon',
    area: '5,200 sq ft',
    beds: '4',
    baths: '5.5',
    price: 'Price on request',
    rooms: 6,
  },
];

function FloorPlan({ rooms }) {
  return (
    <svg viewBox="0 0 720 520" className="h-full w-full" role="img" aria-label={`${rooms} room floor plan`}>
      <rect className="floor-plan-line" x="80" y="60" width="560" height="400" />
      <path className="floor-plan-line" d="M80 290h560M345 60v400" />
      <path className="floor-plan-line" d="M345 205h295M205 290v170" />
      {rooms >= 4 && <path className="floor-plan-line" d="M490 60v145M345 360h295" />}
      {rooms >= 5 && <path className="floor-plan-line" d="M80 170h265M535 360v100" />}
      {rooms >= 6 && <path className="floor-plan-line" d="M205 60v110M80 375h265" />}
      <path className="floor-plan-line" d="M118 290v-52a38 38 0 0 1 38 38" />
      <path className="floor-plan-line" d="M345 332h-48a48 48 0 0 1 48-48" />
      <path className="floor-plan-line" d="M640 252h-44a44 44 0 0 1 44-44" />
      <rect className="floor-plan-line" x="110" y="95" width="112" height="48" />
      <rect className="floor-plan-line" x="402" y="95" width="160" height="55" />
      <circle className="floor-plan-line" cx="465" cy="285" r="42" />
      <path className="floor-plan-line" d="M80 460h560M255 476h210" />
      <text x="108" y="325" className="fill-current text-[11px] tracking-[0.18em] uppercase">
        Terrace
      </text>
      <text x="405" y="190" className="fill-current text-[11px] tracking-[0.18em] uppercase">
        Living
      </text>
    </svg>
  );
}

export default function Residences() {
  const [activeId, setActiveId] = useState('2BR');
  const sectionRef = useRef(null);
  const planRef = useRef(null);
  const detailsRef = useRef(null);
  const active = residences.find((item) => item.id === activeId);

  useLayoutEffect(() => {
    const paths = planRef.current?.querySelectorAll('.floor-plan-line');
    if (!paths) return undefined;

    const context = gsap.context(() => {
      paths.forEach((path) => {
        if (typeof path.getTotalLength !== 'function') return;
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });

      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 1.15,
        stagger: 0.035,
        ease: 'power2.inOut',
      });
      gsap.fromTo(
        detailsRef.current.children,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.07, ease: 'power3.out' },
      );
    }, sectionRef);

    return () => context.revert();
  }, [activeId]);

  return (
    <section id="residences" ref={sectionRef} className="bg-bone py-28 md:py-40">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-8 border-b border-charcoal/20 pb-10 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-taupe">03 — Residences</p>
            <h2 className="font-display mt-5 text-6xl leading-[0.9] text-ink md:text-8xl">Your private world.</h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-charcoal/55">
            Expansive plans, natural materials and framed city views create homes of enduring calm.
          </p>
        </div>

        <div className="mt-10 flex gap-7 overflow-x-auto border-b border-charcoal/15">
          {residences.map((residence) => (
            <button
              key={residence.id}
              type="button"
              onClick={() => setActiveId(residence.id)}
              className={`shrink-0 border-b py-4 text-xs font-semibold tracking-[0.18em] uppercase transition ${
                activeId === residence.id
                  ? 'border-gold text-charcoal'
                  : 'border-transparent text-charcoal/40 hover:text-charcoal'
              }`}
            >
              {residence.id}
            </button>
          ))}
        </div>

        <div className="mt-14 grid items-center gap-14 lg:grid-cols-[1.3fr_0.7fr]">
          <div ref={planRef} className="aspect-[1.35] min-h-0 text-charcoal/75">
            <FloorPlan key={active.id} rooms={active.rooms} />
          </div>

          <div ref={detailsRef}>
            <p className="eyebrow text-gold">{active.id} residence</p>
            <h3 className="font-display mt-3 text-5xl text-ink md:text-6xl">{active.name}</h3>
            <div className="mt-10 divide-y divide-charcoal/15 border-y border-charcoal/15">
              {[
                ['Internal area', active.area],
                ['Bedrooms', active.beds],
                ['Bathrooms', active.baths],
                ['Price from', active.price],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between py-5">
                  <span className="text-xs tracking-[0.12em] text-charcoal/45 uppercase">{label}</span>
                  <span className="font-display text-xl text-charcoal">{value}</span>
                </div>
              ))}
            </div>
            <a
              href="#enquire"
              className="mt-8 inline-flex border-b border-gold pb-2 text-xs font-semibold tracking-[0.18em] uppercase"
            >
              Request floor plan
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
