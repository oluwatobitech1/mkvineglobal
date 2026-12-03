"use client";

import { useEffect, useRef, useState } from "react";

// Counters show true facts taken from the site's own content, never made-up figures.
// The real number is in the HTML from the start (so it is right with no JavaScript). In the browser it counts up
// once when scrolled into view; if anything stops that, it falls back to the real number, never to 0.
function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let done = false;
    const finish = () => { done = true; cancelAnimationFrame(raf); setN(to); };
    setN(0);
    const safety = setTimeout(() => { if (!done) finish(); }, 6000); // never stay at 0 if the section is not seen
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      clearTimeout(safety);
      const t0 = performance.now();
      const step = (t: number) => {
        const p = Math.min((t - t0) / 1500, 1);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step); else done = true;
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(safety); cancelAnimationFrame(raf); };
  }, [to]);

  return <span ref={ref}>{n}</span>;
}

export function Stats({ items }: { items: { value: number; label: string }[] }) {
  return (
    <section aria-label="At a glance" className="border-y border-line bg-bg-2">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-5 py-14 lg:grid-cols-4 lg:px-8" data-stagger>
        {items.map((s) => (
          <div key={s.label}>
            <dd className="order-first font-display text-6xl font-extrabold leading-none text-brand-blue sm:text-7xl">
              <Count to={s.value} />
            </dd>
            <dt className="mt-3 max-w-[14rem] text-sm text-muted">{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
