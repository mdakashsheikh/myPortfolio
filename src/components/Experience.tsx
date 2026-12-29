"use client"

import { useRef } from "react"
import { FaMapMarkerAlt } from "react-icons/fa"
import { EXPERIENCES } from "../constants"
import { motion, useScroll, useSpring } from "framer-motion"
import SectionHeading from "./animations/SectionHeading"
import { fadeIn, popIn, staggerContainer, viewport } from "../utils/motion"

const Experience = () => {
    const listRef = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: listRef, offset: ["start center", "end center"] })
    // Timeline line draws itself as the list scrolls past the middle of the screen.
    const lineScale = useSpring(scrollYProgress, { stiffness: 60, damping: 25 })

    return (
        <section id="experience" aria-label="Experience" className="border-b border-neutral-900 pb-4">
            <SectionHeading title="Experience" />
            <div ref={listRef} className="relative pl-8">
                <div className="absolute left-2 top-0 h-full w-0.5 bg-neutral-800" />
                <motion.div
                    style={{ scaleY: lineScale }}
                    className="absolute left-2 top-0 h-full w-0.5 origin-top bg-gradient-to-b from-pink-400 via-purple-500 to-cyan-400"
                />

                {EXPERIENCES.map((experience, index) => (
                    <div
                        key={index}
                        className="relative mb-8 flex flex-wrap lg:justify-center"
                    >
                        {/* Timeline dot with a pulsing ring */}
                        <motion.span
                            variants={popIn()}
                            initial="hidden"
                            whileInView="visible"
                            viewport={viewport}
                            className="absolute -left-[30px] top-1 h-4 w-4 rounded-full bg-purple-500"
                        >
                            <motion.span
                                className="absolute inset-0 rounded-full bg-purple-500"
                                animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                                transition={{ duration: 3.2, repeat: Infinity, ease: "easeOut" }}
                            />
                        </motion.span>

                        <motion.div
                            variants={fadeIn("right", 0, 1.3, 50)}
                            initial="hidden"
                            whileInView="visible"
                            viewport={viewport}
                            className="w-full lg:w-1/4"
                        >
                            <p className="mb-1 text-sm text-neutral-400">{experience.year}</p>
                            <p className="mb-2 flex items-center gap-1 text-xs text-neutral-500">
                                <FaMapMarkerAlt className="text-pink-400" />
                                {experience.location}
                            </p>
                        </motion.div>
                        <motion.div
                            variants={fadeIn("left", 0.2, 1.3, 50)}
                            initial="hidden"
                            whileInView="visible"
                            viewport={viewport}
                            whileHover={{ x: 6, backgroundColor: "rgba(38,38,38,0.35)" }}
                            className="w-full max-w-xl rounded-xl p-3 transition-colors lg:h-3/4"
                        >
                            <h6 className="mb-2 font-semibold">
                                {experience.role} -{" "}
                                <span className="text-sm text-purple-100">{experience.company}</span>
                            </h6>
                            <p className="mb-4 text-neutral-400">{experience.description}</p>
                            <motion.div
                                variants={staggerContainer(0.06, 0.4)}
                                initial="hidden"
                                whileInView="visible"
                                viewport={viewport}
                                className="flex flex-wrap gap-y-3"
                            >
                                {experience.technologies.map((tech, index) => (
                                    <motion.span
                                        key={index}
                                        variants={popIn()}
                                        whileHover={{ scale: 1.15, y: -3 }}
                                        className="mr-2 rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-800"
                                    >
                                        {tech}
                                    </motion.span>
                                ))}
                            </motion.div>
                        </motion.div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Experience
