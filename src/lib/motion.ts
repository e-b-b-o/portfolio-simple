import type { Transition } from 'motion/react';

/** Reference Framer spring for hero & section entrances (duration: 1.2, bounce: 0). */
export const REF_SPRING: Transition = {
  type: 'spring',
  duration: 1.2,
  bounce: 0,
};

/** Reference hero parallax spring (stiffness: 249, damping: 78, mass: 1). */
export const HERO_PARALLAX_SPRING = {
  stiffness: 249,
  damping: 78,
  mass: 1,
} as const;

/** Reference card hover scale easing ([0.22, 1, 0.36, 1], duration: 0.6s). */
export const IMAGE_HOVER_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Standard viewport trigger matching reference threshold (0.16–0.2, once: true). */
export const REF_VIEWPORT = {
  once: true,
  amount: 0.16,
} as const;

/** Reference scramble character set for button hover transitions. */
export const SCRAMBLE_CHARS =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*+-=';
