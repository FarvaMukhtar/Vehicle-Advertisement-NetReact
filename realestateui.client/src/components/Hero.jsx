import { useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, ShieldCheck, CalendarDays, CarFront } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const heroVideo = '/video/landcruiser.mp4';
const heroFallback =
  'https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=2400&q=92';

export default function Hero() {
  const heroRef = useRef(null);
  const imageRef = useRef(null);
  const contentRef = useRef(null);
  const [videoFailed, setVideoFailed] = useState(false);

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      gsap.fromTo(
        contentRef.current.children,
        { opacity: 0, y: 34 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.2 },
      );
      gsap.to(imageRef.current, {
        scale: 1.12,
        yPercent: 7,
        ease: 'none',
        scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
          end: 'bottom top',
        scrub: 1,
        },
      });
    }, heroRef);
    return () => context.revert();
  }, []);

  return (
    <section ref={heroRef} id="top" className="noise relative min-h-[100svh] overflow-hidden bg-charcoal text-bone">
        <div ref={imageRef} className="absolute inset-0 scale-105">
          {videoFailed ? (
            <img
              src={heroFallback}
              alt="Toyota Land Cruiser"
              className="car-image size-full object-cover object-center"
            />
          ) : (
            <video
              src={heroVideo}
              poster={heroFallback}
              onError={() => setVideoFailed(true)}
              className="car-image size-full object-cover object-center"
              autoPlay
              muted
              loop
              playsInline
              aria-label="Toyota Land Cruiser in motion"
            />
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/55 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-black/40" />

        <div ref={contentRef} className="section-shell relative z-20 flex min-h-[100svh] flex-col justify-center pt-28 pb-28">
          <p className="eyebrow mb-5 flex items-center gap-3 text-gold">
            <span className="h-px w-10 bg-gold" /> Chaudary Motors · Gujranwala
          </p>
          <h1 className="font-display max-w-4xl text-[clamp(4.8rem,10vw,9.5rem)] leading-[0.78] font-bold tracking-[-0.035em] uppercase">
            Drive beyond
            <span className="outline-text block">ordinary.</span>
          </h1>
          <p className="mt-7 max-w-xl text-sm leading-7 text-bone/65 md:text-base">
            Explore an exclusive collection of Toyota Fortuner, Land Cruiser V8, BMW and Audi vehicles
            on Nowshera Road, Gujranwala. Inspected, verified and ready for your next journey.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#residences" className="group flex items-center gap-8 rounded-full bg-gold px-7 py-4 text-xs font-bold tracking-[0.14em] text-charcoal uppercase">
              Explore inventory <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#location" className="rounded-full border border-white/30 px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase backdrop-blur-sm transition hover:border-gold hover:text-gold">
              Sell your car
            </a>
          </div>
          <div className="mt-16 grid max-w-2xl grid-cols-1 gap-5 border-t border-white/15 pt-6 sm:grid-cols-3">
            {[
              [ShieldCheck, '150-point', 'Quality inspection'],
              [CalendarDays, 'Easy finance', 'Flexible plans'],
              [CarFront, 'Trade-in', 'Best market value'],
            ].map(([Icon, value, label]) => (
              <div key={value} className="flex items-center gap-3">
                <Icon size={19} className="text-gold" />
                <div>
                  <strong className="block text-xs">{value}</strong>
                  <span className="text-[0.62rem] text-bone/45">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute right-5 bottom-7 z-20 hidden items-center gap-3 text-bone/45 md:flex">
          <span className="eyebrow text-[0.52rem]">Scroll to explore</span>
          <ChevronDown size={16} className="animate-bounce text-gold" />
        </div>
      </section>
  );
}
