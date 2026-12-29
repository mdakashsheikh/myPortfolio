import type { Variants } from "framer-motion";

/** Gentle ease-out shared by all entrance animations. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

type Direction = "up" | "down" | "left" | "right";

const offset = (direction: Direction, distance: number) => ({
    x: direction === "left" ? -distance : direction === "right" ? distance : 0,
    y: direction === "up" ? distance : direction === "down" ? -distance : 0,
});

/** Fade + slide in from a direction, with optional blur. */
export const fadeIn = (
    direction: Direction = "up",
    delay = 0,
    duration = 1.2,
    distance = 40,
): Variants => ({
    hidden: { opacity: 0, filter: "blur(8px)", ...offset(direction, distance) },
    visible: {
        opacity: 1,
        x: 0,
        y: 0,
        filter: "blur(0px)",
        transition: { duration, delay, ease: EASE_OUT },
    },
});

/** Parent that staggers its children's "hidden" -> "visible" transition. */
export const staggerContainer = (stagger = 0.1, delayChildren = 0): Variants => ({
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren } },
});

/** Pop-in scale used for chips and icons. */
export const popIn = (delay = 0): Variants => ({
    hidden: { opacity: 0, scale: 0.8, y: 12 },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: { duration: 0.9, delay, ease: EASE_OUT },
    },
});

/** Shared viewport settings for scroll-triggered reveals. */
export const viewport = { once: true, amount: 0.25 } as const;
