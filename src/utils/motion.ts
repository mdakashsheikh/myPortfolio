import type { Variants } from "framer-motion";

type Direction = "up" | "down" | "left" | "right";

const offset = (direction: Direction, distance: number) => ({
    x: direction === "left" ? -distance : direction === "right" ? distance : 0,
    y: direction === "up" ? distance : direction === "down" ? -distance : 0,
});

/** Fade + slide in from a direction, with optional blur. */
export const fadeIn = (
    direction: Direction = "up",
    delay = 0,
    duration = 0.8,
    distance = 60,
): Variants => ({
    hidden: { opacity: 0, filter: "blur(8px)", ...offset(direction, distance) },
    visible: {
        opacity: 1,
        x: 0,
        y: 0,
        filter: "blur(0px)",
        transition: { type: "spring", duration, delay, bounce: 0.25 },
    },
});

/** Parent that staggers its children's "hidden" -> "visible" transition. */
export const staggerContainer = (stagger = 0.1, delayChildren = 0): Variants => ({
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren } },
});

/** Pop-in scale used for chips and icons. */
export const popIn = (delay = 0): Variants => ({
    hidden: { opacity: 0, scale: 0.4, rotate: -15 },
    visible: {
        opacity: 1,
        scale: 1,
        rotate: 0,
        transition: { type: "spring", stiffness: 260, damping: 16, delay },
    },
});

/** Shared viewport settings for scroll-triggered reveals. */
export const viewport = { once: true, amount: 0.25 } as const;
