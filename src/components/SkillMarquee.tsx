"use client";

import { useRef } from "react";
import {
    motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform,
    useVelocity, wrap,
} from "framer-motion";
import { SKILLS } from "../constants";

const ALL_SKILLS = SKILLS.flatMap((group) => group.skills);
const HALF = Math.ceil(ALL_SKILLS.length / 2);
const ROWS = [
    { skills: ALL_SKILLS.slice(0, HALF), direction: -1 },
    { skills: ALL_SKILLS.slice(HALF), direction: 1 },
];
/** Percent of the row's width travelled per second. */
const BASE_SPEED = 0.4;

const Row = ({ skills, direction }: { skills: string[]; direction: number }) => {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref);
    const reduceMotion = useReducedMotion();
    const offset = useMotionValue(0);
    // The row holds four copies, so moving by one copy (25%) loops seamlessly.
    const x = useTransform(offset, (v) => `${wrap(-25, 0, v)}%`);

    // Scrolling speeds the row up a little, then it eases back.
    const { scrollY } = useScroll();
    const velocity = useSpring(useVelocity(scrollY), { stiffness: 60, damping: 30 });
    const boost = useTransform(velocity, (v) => Math.min(Math.abs(v) / 800, 2.5));

    useAnimationFrame((_, delta) => {
        if (!inView || reduceMotion) return;
        const seconds = Math.min(delta, 50) / 1000;
        offset.set(offset.get() + direction * BASE_SPEED * (1 + boost.get()) * seconds);
    });

    return (
        <div ref={ref} className="overflow-hidden">
            <motion.div style={{ x }} className="flex w-max">
                {[0, 1, 2, 3].map((copy) => (
                    <div key={copy} className="flex shrink-0">
                        {skills.map((skill) => (
                            <span
                                key={skill}
                                className="flex items-center whitespace-nowrap text-3xl font-thin tracking-tight text-neutral-500 lg:text-5xl"
                            >
                                {skill}
                                <span className="mx-6 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-pink-400 to-cyan-400" />
                            </span>
                        ))}
                    </div>
                ))}
            </motion.div>
        </div>
    );
};

/** Two rows of skills drifting in opposite directions. Decorative: the Skills section has the real list. */
const SkillMarquee = () => (
    <div
        aria-hidden
        className="space-y-6 border-b border-neutral-900 py-14 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]"
    >
        {ROWS.map((row) => (
            <Row key={row.direction} {...row} />
        ))}
    </div>
);

export default SkillMarquee;
