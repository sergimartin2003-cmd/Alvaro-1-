import type { Variants } from 'framer-motion';

type Bezier = [number, number, number, number];

/** Signature easing — soft, expensive deceleration used across the site. */
export const easeLuxe: Bezier = [0.22, 1, 0.36, 1];
export const easeMagnetic: Bezier = [0.34, 1.56, 0.64, 1];

/** Reveal a single element as it enters the viewport. */
export const reveal: Variants = {
  hidden: { opacity: 0, y: 32, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: easeLuxe },
  },
};

/** Stagger container for sequencing children. */
export const stagger = (staggerChildren = 0.09, delayChildren = 0): Variants => ({
  hidden: {},
  visible: {
    transition: { staggerChildren, delayChildren },
  },
});

/** Child item used inside a `stagger` container. */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: easeLuxe },
  },
};

/** Scale + fade entrance for cards / media. */
export const riseIn: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.85, ease: easeLuxe },
  },
};

/** Letter-by-letter container for hero headlines. */
export const headlineContainer: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.045, delayChildren: 0.15 } },
};

export const headlineWord: Variants = {
  hidden: { opacity: 0, y: '110%', rotateX: -40 },
  visible: {
    opacity: 1,
    y: '0%',
    rotateX: 0,
    transition: { duration: 1, ease: easeLuxe },
  },
};

/** Shared viewport config so reveals fire once, slightly before fully in view. */
export const viewportOnce = { once: true, margin: '-12% 0px -12% 0px' } as const;
