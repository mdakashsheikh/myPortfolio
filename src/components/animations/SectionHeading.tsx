"use client";

import { motion, type Variants } from "framer-motion";
import { EASE_OUT, viewport } from "../../utils/motion";

interface SectionHeadingProps {
    title: string;
    highlight?: string;
}

const letter: Variants = {
    hidden: { opacity: 0, y: 24, rotateX: -45 },
    visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 1, ease: EASE_OUT } },
};

/** Section title that reveals letter by letter, with an underline that draws in. */
const SectionHeading = ({ title, highlight }: SectionHeadingProps) => {
    const words = highlight ? [title, highlight] : [title];

    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            transition={{ staggerChildren: 0.04 }}
            className="my-20 flex flex-col items-center"
        >
            <h2 className="text-center text-4xl" style={{ perspective: 600 }}>
                <span className="sr-only">{words.join(" ")}</span>
                {words.map((word, w) => (
                    <span key={w} aria-hidden className={w === 1 ? "text-neutral-500" : undefined}>
                        {w > 0 && " "}
                        {word.split("").map((char, i) => (
                            <motion.span key={i} variants={letter} className="inline-block">
                                {char === " " ? "\u00A0" : char}
                            </motion.span>
                        ))}
                    </span>
                ))}
            </h2>
            <motion.span
                variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 1.4, delay: 0.4, ease: EASE_OUT } } }}
                className="mt-4 h-1 w-24 origin-center rounded-full bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400"
            />
        </motion.div>
    );
};

export default SectionHeading;
