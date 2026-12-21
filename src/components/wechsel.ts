import { useEffect, useRef, useState } from 'react';

/** Zählt weiter, solange das Element sichtbar ist. Steht bei reduzierter Bewegung und auf Wunsch still. */
export function useWechsel<T extends HTMLElement>(dauer: number) {
  const ref = useRef<T>(null);
  const [nummer, setNummer] = useState(0);
  const [angehalten, setAngehalten] = useState(false);
  useEffect(() => {
    const element = ref.current;
    if (!element || angehalten || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let uhr: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(([eintrag]) => {
      clearInterval(uhr);
      if (eintrag.isIntersecting) uhr = setInterval(() => setNummer((alt) => alt + 1), dauer);
    });
    observer.observe(element);
    return () => {
      clearInterval(uhr);
      observer.disconnect();
    };
  }, [angehalten, dauer]);
  return { ref, nummer, setNummer, angehalten, setAngehalten };
}
