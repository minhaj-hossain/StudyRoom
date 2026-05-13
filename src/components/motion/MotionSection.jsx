'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * MotionSection - A reusable wrapper for GSAP ScrollTrigger animations.
 * 
 * @param {string} animation - "fade-up", "fade-down", "fade-left", "fade-right", "zoom-in", "zoom-out"
 * @param {number} delay - Animation delay in seconds
 * @param {number} duration - Animation duration in seconds
 * @param {string} start - ScrollTrigger start position (e.g., "top 85%")
 */
export default function MotionSection({ 
  children, 
  animation = "fade-up", 
  delay = 0,
  duration = 0.8,
  start = "top 85%",
  className = "",
  as: Component = "section"
}) {
  const elementRef = useRef(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    // Animation presets
    const variants = {
      "fade-up": { y: 60, opacity: 0 },
      "fade-down": { y: -60, opacity: 0 },
      "fade-left": { x: 60, opacity: 0 },
      "fade-right": { x: -60, opacity: 0 },
      "zoom-in": { scale: 0.95, opacity: 0 },
      "zoom-out": { scale: 1.05, opacity: 0 },
    };

    const initialVars = variants[animation] || variants["fade-up"];

    // Set initial state to avoid flash of unstyled content
    gsap.set(el, initialVars);

    const anim = gsap.to(el, {
      ...{ x: 0, y: 0, scale: 1, opacity: 1 },
      duration: duration,
      delay: delay,
      ease: "expo.out",
      scrollTrigger: {
        trigger: el,
        start: start,
        toggleActions: "play none none reverse",
        // markers: true, // Uncomment for debugging
      }
    });

    return () => {
      if (anim) anim.kill();
      ScrollTrigger.getAll().filter(st => st.trigger === el).forEach(st => st.kill());
    };
  }, [animation, delay, duration, start]);

  return (
    <Component 
      ref={elementRef} 
      className={`motion-section will-change-contents ${className}`}
    >
      {children}
    </Component>
  );
}
