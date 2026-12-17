import React, { useEffect, useRef, useState } from 'react';

/**
 * Scroll-triggered count-up component.
 * Automatically animates numeric values (integers or decimals, preserving any
 * prefix/suffix in all 5 languages) when the element enters the viewport.
 */
export function AnimatedStat({ value, duration = 1350 }) {
  const ref = useRef(null);
  const str = String(value || '');

  // Match first number (integer or decimal) while keeping prefix and suffix intact
  // Skip ordinal strings like "4th Largest" so ordinals stay exact.
  const isOrdinal = /\b\d+(st|nd|rd|th)\b/i.test(str);
  const match = !isOrdinal ? str.match(/^(.*?)(\d+(?:\.\d+)?)(.*)$/) : null;

  const target = match ? parseFloat(match[2]) : null;
  const decimals = match && match[2].includes('.') ? match[2].split('.')[1].length : 0;
  const prefix = match ? match[1] : '';
  const suffix = match ? match[3] : '';

  const [display, setDisplay] = useState(() => (match ? `${prefix}0${suffix}` : str));
  const startedRef = useRef(false);

  useEffect(() => {
    startedRef.current = false;
    setDisplay(match ? `${prefix}0${suffix}` : str);
  }, [str]);

  useEffect(() => {
    if (!match || target === null) return;
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setDisplay(str);
      return;
    }

    let rafId = null;

    const startCount = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const startTime = performance.now();

      const step = (now) => {
        const elapsed = now - startTime;
        const t = Math.min(1, elapsed / duration);
        // Smooth ease-out cubic
        const eased = 1 - Math.pow(1 - t, 3);
        const current = target * eased;
        const formatted = decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString();
        setDisplay(`${prefix}${formatted}${suffix}`);
        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setDisplay(str);
        }
      };

      rafId = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startCount();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [str, duration]);

  return <span ref={ref}>{display}</span>;
}
