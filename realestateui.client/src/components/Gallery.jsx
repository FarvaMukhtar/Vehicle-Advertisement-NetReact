import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const images = [
  {
    src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=88',
    alt: 'Performance car on an open road',
    className: 'md:col-span-7 md:row-span-2',
  },
  {
    src: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1100&q=88',
    alt: 'Luxury sports car',
    className: 'md:col-span-5',
  },
  {
    src: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=1100&q=88',
    alt: 'Premium car detail',
    className: 'md:col-span-5',
  },
  {
    src: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=88',
    alt: 'Sports coupe in motion',
    className: 'md:col-span-5',
  },
  {
    src: 'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1500&q=88',
    alt: 'Modern luxury vehicle',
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
    <section id="gallery" ref={sectionRef} className="bg-ink py-28 text-bone md:py-40">
      <div className="section-shell">
        <div className="mb-16 flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-gold">04 — The experience</p>
            <h2 className="font-display mt-4 text-6xl font-bold uppercase md:text-8xl">Made for the road.</h2>
          </div>
          <p className="max-w-sm text-sm leading-7 text-bone/50">
            Exceptional cars deserve an exceptional buying experience—from first look to first drive.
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
