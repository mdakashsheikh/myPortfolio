"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Gradient bar at the top of the page that fills as the user scrolls. */
const ScrollProgress = () => {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

    return (
        <motion.div
            style={{ scaleX }}
            className="fixed left-0 right-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400"
        />
    );
};

export default ScrollProgress;
