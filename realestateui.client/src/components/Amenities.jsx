import { useLayoutEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const amenities = [
  {
    number: '01',
    title: 'Toyota Fortuner',
    description: 'Commanding presence, seven-seat versatility and trusted 4x4 capability for every road.',
    image:
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1800&q=88',
  },
  {
    number: '02',
    title: 'Land Cruiser V8',
    description: 'Legendary durability meets first-class comfort in Toyota’s flagship all-terrain icon.',
    image:
      'https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1800&q=88',
  },
  {
    number: '03',
    title: 'BMW',
    description: 'Precision dynamics, unmistakable design and technology created for people who love driving.',
    image:
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1800&q=88',
  },
  {
    number: '04',
    title: 'Audi',
    description: 'Progressive luxury, quattro confidence and intelligent performance in perfect balance.',
    image:
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1800&q=88',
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
          <p className="eyebrow text-gold">02 — Featured marques</p>
          <h2 className="font-display mt-4 text-6xl leading-none font-bold uppercase md:text-8xl">Built to move you.</h2>
        </div>
        <p className="hidden max-w-xs text-sm leading-6 text-bone/50 md:block">
          From unstoppable SUVs to precision European performance—find the car that fits your ambition.
        </p>
      </div>

      <div ref={trackRef} className="flex w-max flex-col gap-5 px-4 md:flex-row md:px-[max(2.5rem,calc((100vw-1440px)/2))]">
        {amenities.map((amenity) => (
          <article
            key={amenity.title}
            className="group relative h-[66vh] w-[calc(100vw-2rem)] shrink-0 overflow-hidden rounded-2xl bg-stone-800 md:h-[65vh] md:w-[68vw] lg:w-[54vw]"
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
                <h3 className="font-display text-5xl font-bold uppercase md:text-7xl">{amenity.title}</h3>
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
