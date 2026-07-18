/**
 * Animation Utilities
 * 
 * Reusable animation utilities following ANIMATION_SYSTEM.md.
 * All animations respect prefers-reduced-motion.
 */

export const prefersReducedMotion = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

export const animationDurations = {
  fast: '150ms',
  base: '250ms',
  slow: '400ms',
  reveal: '600ms',
} as const;

export const animationEasing = {
  standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
  outExpo: 'cubic-bezier(0.16, 1, 0.3, 1)',
  inOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
} as const;

export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 },
  transition: { duration: parseFloat(animationDurations.base) / 1000, ease: animationEasing.outExpo },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: parseFloat(animationDurations.base) / 1000, ease: animationEasing.standard },
};

export const scaleIn = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.95 },
  transition: { duration: parseFloat(animationDurations.base) / 1000, ease: animationEasing.outExpo },
};

export const slideInLeft = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -20 },
  transition: { duration: parseFloat(animationDurations.base) / 1000, ease: animationEasing.outExpo },
};

export const slideInRight = {
  initial: { opacity: 0, x: 20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 },
  transition: { duration: parseFloat(animationDurations.base) / 1000, ease: animationEasing.outExpo },
};
