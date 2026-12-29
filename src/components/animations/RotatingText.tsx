"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface RotatingTextProps {
    words: string[];
    interval?: number;
    className?: string;
}

/** Cycles through a list of words with a flip-up transition. */
const RotatingText = ({ words, interval = 4000, className = "" }: RotatingTextProps) => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const id = setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
        return () => clearInterval(id);
    }, [words.length, interval]);

    return (
        <span className="relative inline-flex h-[1.3em] overflow-hidden align-bottom">
            <AnimatePresence mode="wait">
                <motion.span
                    key={words[index]}
                    initial={{ y: "100%", opacity: 0, rotateX: -30 }}
                    animate={{ y: "0%", opacity: 1, rotateX: 0 }}
                    exit={{ y: "-100%", opacity: 0, rotateX: 30 }}
                    transition={{ duration: 0.7, ease: "easeInOut" }}
                    className={`inline-block ${className}`}
                >
                    {words[index]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
};

export default RotatingText;
