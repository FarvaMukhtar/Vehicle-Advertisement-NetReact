import { useLayoutEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const copy =
  'More than a showroom. Chaudary Motors brings together iconic engineering, transparent ownership and a buying experience built around the way you want to drive.';

export default function Story() {
  const sectionRef = useRef(null);
  const words = useMemo(() => copy.split(' '), []);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const wordElements = gsap.utils.toArray('.story-word');

      gsap.fromTo(
        wordElements,
        { opacity: reduceMotion ? 1 : 0.13, y: reduceMotion ? 0 : 18 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.055,
          ease: 'none',
          scrollTrigger: reduceMotion
            ? undefined
            : {
                trigger: sectionRef.current,
                start: 'top top',
                end: '+=170%',
                pin: true,
                scrub: 1,
              },
        },
      );
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section id="story" ref={sectionRef} className="automotive-grid relative grid min-h-screen place-items-center bg-ink py-28 text-bone">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.3fr_1fr]">
          <div>
            <p className="eyebrow text-gold">01 — Our standard</p>
            <div className="mt-5 h-px w-20 bg-gold/60" />
          </div>
          <p className="font-display max-w-4xl text-[clamp(1.5rem,2.6vw,2.6rem)] leading-[1.25] font-semibold uppercase">
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className="story-word mr-[0.3em] inline-block">
                {word}
              </span>
            ))}
          </p>
        </div>
        <div className="mt-20 grid gap-8 border-t border-white/10 pt-8 md:grid-cols-3">
          {[
            ['500+', 'Vehicles delivered'],
            ['12 years', 'Automotive expertise'],
            ['4.9 / 5', 'Customer rating'],
          ].map(([value, label]) => (
            <div key={label}>
              <strong className="font-display text-4xl text-gold">{value}</strong>
              <p className="mt-1 text-xs tracking-[0.12em] text-bone/45 uppercase">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
