"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface MagneticProps {
    children: ReactNode;
    className?: string;
    /** Fraction of the pointer's distance from the center that the content follows. */
    strength?: number;
}

/** Pulls its content gently toward the mouse while hovered. */
const Magnetic = ({ children, className = "inline-block", strength = 0.3 }: MagneticProps) => {
    const reduceMotion = useReducedMotion();
    const targetX = useMotionValue(0);
    const targetY = useMotionValue(0);
    const x = useSpring(targetX, { stiffness: 90, damping: 16 });
    const y = useSpring(targetY, { stiffness: 90, damping: 16 });

    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        if (reduceMotion || e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        targetX.set((e.clientX - rect.left - rect.width / 2) * strength);
        targetY.set((e.clientY - rect.top - rect.height / 2) * strength);
    };

    const reset = () => {
        targetX.set(0);
        targetY.set(0);
    };

    // The outer box stays still so the hover area doesn't move with the content.
    return (
        <div onPointerMove={onMove} onPointerLeave={reset} className={className}>
            <motion.div style={{ x, y }}>{children}</motion.div>
        </div>
    );
};

export default Magnetic;
