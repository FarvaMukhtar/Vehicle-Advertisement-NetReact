import { useLayoutEffect, useRef } from 'react';
import { MapPin } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const places = [
  { name: 'Margalla Hills', time: '08 min', x: '18%', y: '22%' },
  { name: 'F-6 Markaz', time: '05 min', x: '36%', y: '58%' },
  { name: 'Diplomatic Enclave', time: '11 min', x: '70%', y: '34%' },
  { name: 'The Centaurus', time: '09 min', x: '72%', y: '76%' },
];

export default function Location() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        '.location-pin',
        { opacity: 0, scale: 0.4, y: 15 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          stagger: 0.18,
          duration: 0.8,
          ease: 'back.out(1.8)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 62%',
          },
        },
      );

      gsap.fromTo(
        '.neighbourhood-item',
        { opacity: 0, x: -18 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
          },
        },
      );

      gsap.fromTo(
        '.map-road',
        { strokeDasharray: 900, strokeDashoffset: 900 },
        {
          strokeDashoffset: 0,
          duration: 2.2,
          stagger: 0.1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
          },
        },
      );
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section id="location" ref={sectionRef} className="bg-[#252824] py-28 text-bone md:py-40">
      <div className="section-shell grid gap-16 lg:grid-cols-[0.62fr_1.38fr]">
        <div className="lg:pt-16">
          <p className="eyebrow text-gold">04 — Location</p>
          <h2 className="font-display mt-5 text-6xl leading-[0.9] md:text-8xl">
            Above it all.
            <br />
            Close to everything.
          </h2>
          <p className="mt-8 max-w-md text-sm leading-7 text-bone/55">
            Set between the capital’s green ridgeline and its cultural heart, Aurelia offers rare serenity
            without distance.
          </p>

          <div className="mt-12 space-y-5">
            {places.map((place) => (
              <div
                key={place.name}
                className="neighbourhood-item flex justify-between border-b border-white/10 pb-4 text-sm"
              >
                <span>{place.name}</span>
                <span className="text-gold">{place.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative aspect-[1.05] overflow-hidden border border-white/10 bg-[#1e211e]">
          <svg viewBox="0 0 800 760" className="absolute inset-0 size-full" aria-hidden="true">
            <path className="map-road major" d="M-20 580C160 500 180 300 380 300s230-180 470-120" />
            <path className="map-road major" d="M130-20c60 180 280 180 310 390s190 220 400 260" />
            <path className="map-road" d="M-50 220c170 80 270-100 430-20s190 290 480 230" />
            <path className="map-road" d="M40 720c110-190 300-190 350-360S630 80 780 20" />
            <path className="map-road" d="M-30 410c200-20 250 190 470 160s220-130 390-60" />
            <path className="map-road" d="M260-10c-40 170 30 280 190 300s240 100 310 310" />
            <circle cx="410" cy="386" r="105" fill="none" stroke="rgba(242,238,229,.08)" />
            <circle cx="410" cy="386" r="185" fill="none" stroke="rgba(242,238,229,.04)" />
          </svg>

          {places.map((place) => (
            <div
              key={place.name}
              className="location-pin absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: place.x, top: place.y }}
            >
              <div className="group relative">
                <div className="grid size-9 place-items-center rounded-full border border-gold/60 bg-charcoal text-gold shadow-xl">
                  <MapPin size={14} />
                </div>
                <span className="absolute top-1/2 left-11 hidden w-max -translate-y-1/2 bg-bone px-3 py-2 text-[0.62rem] font-semibold tracking-[0.12em] text-charcoal uppercase md:block">
                  {place.name}
                </span>
              </div>
            </div>
          ))}

          <div className="absolute top-[50%] left-[52%] -translate-x-1/2 -translate-y-1/2">
            <span className="absolute inset-0 animate-ping rounded-full bg-gold/50" />
            <span className="relative grid size-14 place-items-center rounded-full border border-gold bg-gold text-charcoal">
              <span className="font-display text-xl font-medium">A</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
