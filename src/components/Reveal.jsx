import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export function Reveal({ children, delay = 0, y = 24, className = '' }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }} className={className}>
      {children}
    </motion.div>
  );
}

export function Counter({ end, duration = 1600, suffix = '' }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });
  const [val, setVal] = React.useState(0);
  React.useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.floor(eased * end));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, end, duration]);
  const formatted = val >= 1000 ? val.toLocaleString('en-IN') : val;
  return <span ref={ref}>{formatted}{suffix}</span>;
}

export function SectionEyebrow({ children }) {
  return <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.25em] uppercase text-amber-700 font-semibold"><span className="h-px w-8 bg-amber-500" />{children}</div>;
}
