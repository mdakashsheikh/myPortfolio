"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

interface WordProps {
    word: string;
    progress: MotionValue<number>;
    range: [number, number];
}

const Word = ({ word, progress, range }: WordProps) => {
    const opacity = useTransform(progress, range, [0.15, 1]);
    return <motion.span style={{ opacity }}>{word} </motion.span>;
};

/** Paragraph whose words light up one after another as it scrolls into view. */
const ScrollRevealText = ({ text, className }: { text: string; className?: string }) => {
    const ref = useRef<HTMLParagraphElement>(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
    const words = text.split(" ");

    return (
        <p ref={ref} className={className}>
            {words.map((word, i) => (
                // Ranges overlap by a few words so the reveal reads as a soft wave.
                <Word
                    key={i}
                    word={word}
                    progress={scrollYProgress}
                    range={[i / (words.length + 6), (i + 6) / (words.length + 6)]}
                />
            ))}
        </p>
    );
};

export default ScrollRevealText;
