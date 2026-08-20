import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const amenities = [
  {
    number: '01',
    title: 'The Sky Lounge',
    description: 'A private salon above the city, reserved exclusively for residents and their guests.',
    image:
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=88',
  },
  {
    number: '02',
    title: 'Wellness Pavilion',
    description: 'A restorative world of stone, water and filtered light with treatment rooms and sauna.',
    image:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1800&q=88',
  },
  {
    number: '03',
    title: 'Garden Pool',
    description: 'A temperature-controlled pool set within an elevated landscape of native planting.',
    image:
      'https://images.unsplash.com/photo-1572331165267-854da2b10ccc?auto=format&fit=crop&w=1800&q=88',
  },
  {
    number: '04',
    title: 'Private Cinema',
    description: 'An intimate screening room with acoustic detailing and a curated residents programme.',
    image:
      'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1800&q=88',
  },
];

export default function Amenities() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia();

      media.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        const getDistance = () => Math.max(0, trackRef.current.scrollWidth - window.innerWidth + 80);
        const horizontal = gsap.to(trackRef.current, {
          x: () => -getDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${getDistance() * 1.15}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        gsap.utils.toArray('.amenity-image').forEach((image) => {
          gsap.fromTo(
            image,
            { xPercent: -7, scale: 1.12 },
            {
              xPercent: 7,
              scale: 1.03,
              ease: 'none',
              scrollTrigger: {
                trigger: image,
                containerAnimation: horizontal,
                start: 'left right',
                end: 'right left',
                scrub: true,
              },
            },
          );
        });

        return () => horizontal.kill();
      });

      return () => media.revert();
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section id="amenities" ref={sectionRef} className="overflow-hidden bg-charcoal py-24 text-bone md:min-h-screen">
      <div className="section-shell mb-14 flex items-end justify-between">
        <div>
          <p className="eyebrow text-gold">02 — Amenities</p>
          <h2 className="font-display mt-4 text-5xl leading-none md:text-7xl">Life, considered.</h2>
        </div>
        <p className="hidden max-w-xs text-sm leading-6 text-bone/50 md:block">
          Spaces for wellbeing, connection and quiet retreat, available at every hour.
        </p>
      </div>

      <div ref={trackRef} className="flex w-max flex-col gap-5 px-4 md:flex-row md:px-[max(2.5rem,calc((100vw-1440px)/2))]">
        {amenities.map((amenity) => (
          <article
            key={amenity.title}
            className="group relative h-[66vh] w-[calc(100vw-2rem)] shrink-0 overflow-hidden bg-stone-800 md:h-[65vh] md:w-[68vw] lg:w-[54vw]"
          >
            <img
              src={amenity.image}
              alt={amenity.title}
              className="amenity-image absolute inset-0 h-full w-[114%] max-w-none object-cover opacity-75"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/10" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 md:p-10">
              <div>
                <p className="eyebrow mb-4 text-gold">{amenity.number}</p>
                <h3 className="font-display text-4xl md:text-6xl">{amenity.title}</h3>
                <p className="mt-4 max-w-lg text-sm leading-6 text-bone/65">{amenity.description}</p>
              </div>
              <ArrowUpRight className="hidden text-gold transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 sm:block" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
