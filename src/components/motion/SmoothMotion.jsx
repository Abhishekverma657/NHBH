'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  MotionConfig,
  useInView,
  useScroll,
  useSpring,
} from 'framer-motion';

export const EASE_FLUID = [0.16, 1, 0.3, 1];
export const SPRING_GENTLE = { type: 'spring', stiffness: 260, damping: 28, mass: 0.9 };

export function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none bg-gradient-to-r from-[var(--nhbh-primary)] via-[var(--nhbh-teal)] to-[var(--nhbh-accent)]"
    />
  );
}

export function FadeInUp({
  children,
  delay = 0,
  duration = 0.65,
  y = 20,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration, delay, ease: EASE_FLUID }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({ children, className = '', stagger = 0.06 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerCard({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18, scale: 0.985 },
        visible: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration: 0.55, ease: EASE_FLUID },
        },
      }}
      whileHover={{ y: -4, transition: { duration: 0.25, ease: EASE_FLUID } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Smoothly animates numeric values (e.g. "350+", "60+") when scrolled into view.
 * Non-numeric strings (e.g. "24×7", "NABH") fade in cleanly without jumping.
 */
export function AnimatedStatValue({ value }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const match = String(value).match(/^(\d+)(.*)$/);
  const target = match ? parseInt(match[1], 10) : null;
  const suffix = match ? match[2] : '';
  const [display, setDisplay] = useState(target !== null ? 0 : value);

  useEffect(() => {
    if (!inView || target === null) return;
    let rafId;
    const duration = 950;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {target !== null ? `${display}${suffix}` : value}
    </span>
  );
}
