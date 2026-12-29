"use client";

import { useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import ParticleField from "./ParticleField";

const blobs = [
    { className: "left-[-10%] top-[10%] h-96 w-96 bg-purple-600/20", x: [0, 120, -60, 0], y: [0, 80, 140, 0], duration: 38 },
    { className: "right-[-10%] top-[40%] h-[28rem] w-[28rem] bg-cyan-500/15", x: [0, -140, 40, 0], y: [0, -60, 100, 0], duration: 44 },
    { className: "bottom-[-10%] left-[30%] h-80 w-80 bg-pink-500/15", x: [0, 80, -120, 0], y: [0, -120, -40, 0], duration: 32 },
];

/**
 * Fixed page background: drifting blurred gradient blobs plus a soft
 * spotlight that follows the mouse pointer.
 */
const AnimatedBackground = () => {
    const mouseX = useMotionValue(-1000);
    const mouseY = useMotionValue(-1000);
    const x = useSpring(mouseX, { stiffness: 80, damping: 20 });
    const y = useSpring(mouseY, { stiffness: 80, damping: 20 });
    const spotlight = useMotionTemplate`radial-gradient(500px circle at ${x}px ${y}px, rgba(139,92,246,0.12), transparent 70%)`;

    useEffect(() => {
        const onMove = (e: PointerEvent) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
    }, [mouseX, mouseY]);

    return (
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
            <div className="absolute inset-0 bg-neutral-950 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]" />
            {blobs.map((blob, i) => (
                <motion.div
                    key={i}
                    className={`absolute rounded-full blur-3xl ${blob.className}`}
                    animate={{ x: blob.x, y: blob.y, scale: [1, 1.15, 0.9, 1] }}
                    transition={{ duration: blob.duration, repeat: Infinity, ease: "easeInOut" }}
                />
            ))}
            <ParticleField />
            <motion.div className="absolute inset-0" style={{ background: spotlight }} />
        </div>
    );
};

export default AnimatedBackground;
