import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const images = [
  {
    src: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=88',
    alt: 'Warm contemporary living room',
    className: 'md:col-span-7 md:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=88',
    alt: 'Sculptural stone kitchen',
    className: 'md:col-span-5',
  },
  {
    src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1100&q=88',
    alt: 'Refined private lounge',
    className: 'md:col-span-5',
  },
  {
    src: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=88',
    alt: 'Minimal interior with city views',
    className: 'md:col-span-5',
  },
  {
    src: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1500&q=88',
    alt: 'Luxury bedroom with neutral palette',
    className: 'md:col-span-7',
  },
];

export default function Gallery() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.utils.toArray('.gallery-card').forEach((card, index) => {
        gsap.to(card, {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          duration: 1.25,
          delay: (index % 2) * 0.08,
          ease: 'power4.inOut',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
          },
        });

        const image = card.querySelector('img');
        gsap.fromTo(
          image,
          { yPercent: -6, scale: 1.1 },
          {
            yPercent: 6,
            scale: 1.02,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section id="gallery" ref={sectionRef} className="bg-bone py-28 md:py-40">
      <div className="section-shell">
        <div className="mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-taupe">05 — Gallery</p>
            <h2 className="font-display mt-4 text-6xl text-ink md:text-8xl">A study in light.</h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-charcoal/55">
            Natural stone, tactile timber and quiet tones compose an atmosphere that feels instinctively
            yours.
          </p>
        </div>

        <div className="grid auto-rows-[36vh] gap-4 md:grid-cols-12 md:auto-rows-[31vh]">
          {images.map((image) => (
            <figure
              key={image.src}
              className={`gallery-card relative min-h-72 overflow-hidden bg-sand ${image.className}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="absolute inset-0 h-[112%] w-full object-cover"
                loading="lazy"
              />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
