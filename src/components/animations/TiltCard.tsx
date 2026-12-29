"use client";

import type { PointerEvent, ReactNode } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCardProps {
    children: ReactNode;
    className?: string;
    /** Maximum rotation in degrees. */
    max?: number;
    /** Adds a soft light and lit border that follow the pointer. */
    glow?: boolean;
}

/** Wrapper that tilts its content in 3D toward the pointer. */
const TiltCard = ({ children, className = "", max = 12, glow = false }: TiltCardProps) => {
    const px = useMotionValue(0.5);
    const py = useMotionValue(0.5);
    const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), { stiffness: 90, damping: 20 });
    const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), { stiffness: 90, damping: 20 });

    const glowX = useTransform(px, (v) => `${v * 100}%`);
    const glowY = useTransform(py, (v) => `${v * 100}%`);
    const light = useMotionTemplate`radial-gradient(320px circle at ${glowX} ${glowY}, rgba(168,85,247,0.16), transparent 70%)`;
    const border = useMotionTemplate`radial-gradient(260px circle at ${glowX} ${glowY}, rgba(34,211,238,0.9), rgba(168,85,247,0.5) 40%, transparent 75%)`;

    const onMove = (e: PointerEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - rect.left) / rect.width);
        py.set((e.clientY - rect.top) / rect.height);
    };

    const reset = () => {
        px.set(0.5);
        py.set(0.5);
    };

    return (
        <motion.div
            onPointerMove={onMove}
            onPointerLeave={reset}
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            className={glow ? `group/glow relative ${className}` : className}
        >
            {children}
            {glow && (
                <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover/glow:opacity-100"
                >
                    <motion.div className="absolute inset-0 rounded-2xl" style={{ background: light }} />
                    {/* Masking out the content box leaves only the 1px edge visible. */}
                    <motion.div
                        className="absolute inset-0 rounded-2xl p-px [mask-composite:exclude] [mask:linear-gradient(#000_0_0)_content-box_exclude,linear-gradient(#000_0_0)]"
                        style={{ background: border }}
                    />
                </div>
            )}
        </motion.div>
    );
};

export default TiltCard;
