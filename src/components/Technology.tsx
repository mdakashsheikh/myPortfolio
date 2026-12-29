"use client";

import type { IconType } from "react-icons";
import { RiReactjsLine, RiNextjsFill } from "react-icons/ri";
import {
    SiMongodb, SiExpress, SiTailwindcss, SiMysql, SiJavascript, SiTypescript, SiRedux,
    SiNestjs, SiRubyonrails, SiPostgresql, SiDocker, SiRedis,
} from "react-icons/si";
import { IoLogoNodejs } from "react-icons/io5";
import { motion } from "framer-motion";
import SectionHeading from "./animations/SectionHeading";
import { popIn, staggerContainer, viewport } from "../utils/motion";

interface Tech {
    name: string;
    icon: IconType;
    className: string;
    glow: string;
    /** Relative float speed in seconds; varied so icons drift out of sync. */
    duration: number;
}

const TECHNOLOGIES: Tech[] = [
    { name: "React", icon: RiReactjsLine, className: "text-cyan-400", glow: "rgba(34,211,238,0.6)", duration: 2.5 },
    { name: "Next.js", icon: RiNextjsFill, className: "", glow: "rgba(255,255,255,0.5)", duration: 3 },
    { name: "MongoDB", icon: SiMongodb, className: "text-green-600", glow: "rgba(22,163,74,0.6)", duration: 5 },
    { name: "MySQL", icon: SiMysql, className: "text-[#00bfff]", glow: "rgba(0,191,255,0.6)", duration: 2 },
    { name: "Node.js", icon: IoLogoNodejs, className: "text-green-600", glow: "rgba(22,163,74,0.6)", duration: 6 },
    { name: "Express", icon: SiExpress, className: "text-white", glow: "rgba(255,255,255,0.5)", duration: 4 },
    { name: "Tailwind", icon: SiTailwindcss, className: "text-cyan-600", glow: "rgba(8,145,178,0.6)", duration: 2.5 },
    { name: "JavaScript", icon: SiJavascript, className: "text-yellow-400", glow: "rgba(250,204,21,0.6)", duration: 3.5 },
    { name: "TypeScript", icon: SiTypescript, className: "text-blue-500", glow: "rgba(59,130,246,0.6)", duration: 4.5 },
    { name: "Redux", icon: SiRedux, className: "text-purple-500", glow: "rgba(168,85,247,0.6)", duration: 3 },
    { name: "Nest.js", icon: SiNestjs, className: "text-red-500", glow: "rgba(239,68,68,0.6)", duration: 5.5 },
    { name: "Ruby on Rails", icon: SiRubyonrails, className: "text-red-600", glow: "rgba(220,38,38,0.6)", duration: 2.8 },
    { name: "PostgreSQL", icon: SiPostgresql, className: "text-sky-400", glow: "rgba(56,189,248,0.6)", duration: 4 },
    { name: "Docker", icon: SiDocker, className: "text-blue-400", glow: "rgba(96,165,250,0.6)", duration: 3.2 },
    { name: "Redis", icon: SiRedis, className: "text-red-500", glow: "rgba(239,68,68,0.6)", duration: 5 },
];

const Technology = () => {
    return (
        <section id="technology" aria-label="Technology" className="border-b border-neutral-900 pb-24">
            <SectionHeading title="Technology" />
            <motion.div
                variants={staggerContainer(0.07)}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                className="flex flex-wrap items-center justify-center gap-x-4 gap-y-10"
            >
                {TECHNOLOGIES.map(({ name, icon: Icon, className, glow, duration }) => (
                    // Outer element pops in on scroll; inner element floats forever.
                    <motion.div key={name} variants={popIn()} className="group relative">
                        <motion.div
                            animate={{ y: [6, -6] }}
                            transition={{ duration: duration + 2, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" }}
                        >
                            <motion.div
                                whileHover={{
                                    scale: 1.1,
                                    rotate: [0, -4, 4, 0],
                                    borderColor: glow,
                                    boxShadow: `0 0 30px ${glow}`,
                                }}
                                whileTap={{ scale: 0.9 }}
                                transition={{ duration: 0.8, ease: "easeInOut" }}
                                className="rounded-2xl border-4 border-neutral-800 p-4"
                            >
                                <Icon className={`text-7xl ${className}`} />
                            </motion.div>
                        </motion.div>
                        <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm text-neutral-400 opacity-0 transition-all duration-300 group-hover:-bottom-10 group-hover:opacity-100">
                            {name}
                        </span>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Technology;
