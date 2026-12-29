"use client"

import { FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa"
import { motion } from "framer-motion"
import { EDUCATION } from "../constants"
import SectionHeading from "./animations/SectionHeading"
import TiltCard from "./animations/TiltCard"
import { fadeIn, viewport } from "../utils/motion"

const Education = () => {
    return (
        <section id="education" aria-label="Education" className="border-b border-neutral-900 pb-24">
            <SectionHeading title="Education" />
            <div className="flex flex-col items-center gap-6">
                {EDUCATION.map((edu) => (
                    <motion.div
                        key={edu.degree}
                        variants={fadeIn("up", 0, 1.3, 50)}
                        initial="hidden"
                        whileInView="visible"
                        viewport={viewport}
                        className="w-full max-w-3xl"
                    >
                        <TiltCard glow max={6}>
                            <motion.div
                                whileHover={{ boxShadow: "0 0 40px rgba(34,211,238,0.25)" }}
                                className="relative flex flex-col items-center gap-6 overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/40 p-8 backdrop-blur sm:flex-row sm:items-start"
                            >
                                {/* Light sweep across the card */}
                                <motion.span
                                    className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 skew-x-12 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                                    animate={{ left: ["-50%", "150%"] }}
                                    transition={{ duration: 5, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
                                />
                                <motion.div
                                    animate={{ rotate: [0, -4, 4, 0], y: [0, -6, 0] }}
                                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                    className="shrink-0 rounded-2xl bg-gradient-to-br from-cyan-500/30 to-purple-600/30 p-5 text-5xl text-cyan-300"
                                >
                                    <FaGraduationCap />
                                </motion.div>
                                <div className="text-center sm:text-left">
                                    <h3 className="text-xl font-semibold text-neutral-100">{edu.degree}</h3>
                                    <p className="mt-1 text-purple-300">{edu.institution}</p>
                                    <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm text-neutral-400 sm:justify-start">
                                        <span className="flex items-center gap-2">
                                            <FaMapMarkerAlt className="text-pink-400" />
                                            {edu.location}
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <FaCalendarAlt className="text-cyan-400" />
                                            {edu.period}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        </TiltCard>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}

export default Education
