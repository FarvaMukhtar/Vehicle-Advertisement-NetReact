import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Box, Images, MousePointer2 } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useImageSequence from '../hooks/useImageSequence';

gsap.registerPlugin(ScrollTrigger);

const HeroBuilding3D = lazy(() => import('./HeroBuilding3D'));
const heroFallback =
  'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=90';

export default function Hero() {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const fallbackRef = useRef(null);
  const overlayRef = useRef(null);
  const progressRef = useRef(0);
  const [mode, setMode] = useState('sequence');
  const [desktopMotion, setDesktopMotion] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setDesktopMotion(desktop.matches && !reduced.matches);
    update();
    desktop.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => {
      desktop.removeEventListener('change', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  const { progress, isReady, hasSequence, drawFrame } = useImageSequence({
    totalFrames: 120,
    enabled: desktopMotion,
  });

  useLayoutEffect(() => {
    if (!isReady || !heroRef.current) return undefined;

    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    let currentFrame = -1;

    const resizeCanvas = () => {
      if (!canvas || !context) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (hasSequence) {
        drawFrame(context, Math.max(currentFrame, 0), canvas.width, canvas.height);
      }
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    if (mode === 'sequence' && hasSequence && context) {
      currentFrame = 0;
      drawFrame(context, 0, canvas.width, canvas.height);
    }

    const animationContext = gsap.context(() => {
      if (!desktopMotion) {
        gsap.fromTo(
          overlayRef.current,
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.25 },
        );
        return;
      }

      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: '+=300%',
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const nextFrame = Math.round(self.progress * 119);
          progressRef.current = self.progress;

          if (mode === 'sequence' && hasSequence && nextFrame !== currentFrame && context) {
            currentFrame = nextFrame;
            drawFrame(context, currentFrame, canvas.width, canvas.height);
          }

          gsap.set(overlayRef.current, {
            opacity: Math.max(0, 1 - self.progress * 2.3),
            y: self.progress * -70,
          });
          gsap.set(fallbackRef.current, {
            scale: 1.04 + self.progress * 0.14,
            yPercent: self.progress * 5,
          });
        },
      });
    }, heroRef);

    ScrollTrigger.refresh();
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      animationContext.revert();
    };
  }, [desktopMotion, drawFrame, hasSequence, isReady, mode]);

  const showLoader = desktopMotion && !isReady;

  return (
    <>
      <div
        className={`fixed inset-0 z-[100] grid place-items-center bg-charcoal text-bone transition-all duration-700 ${
          showLoader ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
        aria-live="polite"
        aria-label={`Loading building sequence ${progress}%`}
      >
        <div className="w-[min(80vw,420px)] text-center">
          <p className="font-display text-3xl tracking-[0.2em]">AURELIA</p>
          <div className="my-7 h-px overflow-hidden bg-white/15">
            <div className="h-full bg-gold transition-[width] duration-200" style={{ width: `${progress}%` }} />
          </div>
          <p className="eyebrow text-bone/60">Preparing your arrival — {progress}%</p>
        </div>
      </div>

      <section ref={heroRef} id="top" className="noise relative h-[100svh] overflow-hidden bg-charcoal text-bone">
        <img
          ref={fallbackRef}
          src={heroFallback}
          alt=""
          className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${
            mode === 'sequence' && hasSequence ? 'opacity-0' : 'opacity-65'
          }`}
        />

        {!desktopMotion && (
          <video
            className="absolute inset-0 size-full object-cover opacity-65"
            autoPlay
            muted
            loop
            playsInline
            poster={heroFallback}
          >
            <source src="/video/hero-mobile.mp4" type="video/mp4" />
          </video>
        )}

        {desktopMotion && mode === 'sequence' && hasSequence && (
          <canvas ref={canvasRef} className="absolute inset-0 size-full" aria-label="Animated tower reveal" />
        )}

        {desktopMotion && mode === '3d' && (
          <div className="absolute inset-0">
            <Suspense fallback={<div className="size-full bg-charcoal" />}>
              <HeroBuilding3D progressRef={progressRef} />
            </Suspense>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/5 to-black/60" />

        <div ref={overlayRef} className="section-shell relative z-30 flex h-full flex-col justify-end pb-16 md:pb-20">
          <p className="eyebrow mb-5 text-gold">Private residences · Islamabad</p>
          <h1 className="font-display max-w-5xl text-[clamp(4.3rem,12vw,11rem)] leading-[0.72] font-normal tracking-[-0.055em]">
            Aurelia
          </h1>
          <div className="mt-8 flex flex-col gap-7 border-t border-white/25 pt-6 md:flex-row md:items-end md:justify-between">
            <p className="max-w-lg font-display text-2xl leading-tight italic text-bone/85 md:text-3xl">
              A rare expression of quiet, elevated living.
            </p>
            <div className="flex items-center gap-3 text-bone/60">
              <MousePointer2 size={14} />
              <span className="eyebrow text-[0.56rem]">Scroll to enter</span>
            </div>
          </div>
        </div>

        {desktopMotion && (
          <div className="absolute right-6 bottom-6 z-40 flex border border-white/20 bg-black/20 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setMode('sequence')}
              className={`flex items-center gap-2 px-3 py-2 text-[0.58rem] tracking-[0.14em] uppercase transition ${
                mode === 'sequence' ? 'bg-bone text-charcoal' : 'text-bone/65'
              }`}
              title={hasSequence ? 'Use image sequence' : 'Add frames to public/seq to enable'}
            >
              <Images size={13} />
              Sequence
            </button>
            <button
              type="button"
              onClick={() => setMode('3d')}
              className={`flex items-center gap-2 px-3 py-2 text-[0.58rem] tracking-[0.14em] uppercase transition ${
                mode === '3d' ? 'bg-bone text-charcoal' : 'text-bone/65'
              }`}
            >
              <Box size={13} />
              3D
            </button>
          </div>
        )}
      </section>
    </>
  );
}
