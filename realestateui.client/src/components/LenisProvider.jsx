/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const LenisContext = createContext(null);

export function useLenis() {
  return useContext(LenisContext);
}

export default function LenisProvider({ children }) {
  const lenisRef = useRef(null);

  // A stable API keeps the context value identical across StrictMode remounts,
  // so consumers never hold on to a destroyed Lenis instance.
  const [api] = useState(() => ({
    scrollTo(target, options) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, options);
        return;
      }
      if (target?.scrollIntoView) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    },
  }));

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      ScrollTrigger.refresh();
      return undefined;
    }

    const instance = new Lenis({
      duration: 1.25,
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.1,
    });
    lenisRef.current = instance;

    const updateScrollTrigger = () => ScrollTrigger.update();
    const raf = (time) => instance.raf(time * 1000);

    instance.on('scroll', updateScrollTrigger);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    ScrollTrigger.refresh();

    return () => {
      instance.off('scroll', updateScrollTrigger);
      gsap.ticker.remove(raf);
      instance.destroy();
      lenisRef.current = null;
    };
  }, []);

  return <LenisContext.Provider value={api}>{children}</LenisContext.Provider>;
}
