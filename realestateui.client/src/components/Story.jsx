import { useLayoutEffect, useMemo, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const copy =
  'Architecture shaped by light, landscape and a profound sense of privacy. Aurelia brings together considered materiality, sweeping views and hospitality-led service in one singular address.';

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
    <section id="story" ref={sectionRef} className="relative grid min-h-screen place-items-center bg-bone py-28">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.3fr_1fr]">
          <div>
            <p className="eyebrow text-taupe">01 — The story</p>
            <div className="mt-5 h-px w-20 bg-gold/60" />
          </div>
          <p className="font-display max-w-5xl text-[clamp(2.7rem,5.5vw,5.7rem)] leading-[0.98] text-ink">
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className="story-word mr-[0.22em] inline-block">
                {word}
              </span>
            ))}
          </p>
        </div>
        <div className="mt-20 grid gap-8 border-t border-charcoal/15 pt-8 text-sm leading-7 text-charcoal/60 md:grid-cols-3">
          <p>Designed by Studio North</p>
          <p>Only 48 private residences</p>
          <p>Completion envisioned 2028</p>
        </div>
      </div>
    </section>
  );
}
