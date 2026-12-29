"use client"

import type { IconType } from "react-icons"
import { FaCode, FaLayerGroup, FaDatabase, FaPalette, FaCodeBranch, FaBrain } from "react-icons/fa"
import { motion } from "framer-motion"
import { SKILLS } from "../constants"
import SectionHeading from "./animations/SectionHeading"
import TiltCard from "./animations/TiltCard"
import { fadeIn, popIn, staggerContainer, viewport } from "../utils/motion"

// Icons in the same order as SKILLS in constants.
const CATEGORY_ICONS: IconType[] = [FaCode, FaLayerGroup, FaDatabase, FaPalette, FaCodeBranch, FaBrain]

const Skills = () => {
    return (
        <section id="skills" aria-label="Skills" className="border-b border-neutral-900 pb-24">
            <SectionHeading title="My" highlight="Skills" />
            <motion.div
                variants={staggerContainer(0.12)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
                {SKILLS.map((group, i) => {
                    const Icon = CATEGORY_ICONS[i % CATEGORY_ICONS.length]
                    return (
                        <motion.div key={group.category} variants={fadeIn("up")}>
                            <TiltCard glow max={8} className="h-full">
                                <motion.div
                                    whileHover={{ borderColor: "rgba(168,85,247,0.6)", boxShadow: "0 0 30px rgba(168,85,247,0.25)" }}
                                    className="h-full rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 backdrop-blur"
                                >
                                    <div className="mb-4 flex items-center gap-3">
                                        <motion.span
                                            whileHover={{ rotate: 360 }}
                                            transition={{ duration: 1.2, ease: "easeInOut" }}
                                            className="rounded-xl bg-gradient-to-br from-pink-500/30 to-purple-600/30 p-3 text-xl text-purple-300"
                                        >
                                            <Icon />
                                        </motion.span>
                                        <h3 className="font-semibold text-neutral-200">{group.category}</h3>
                                    </div>
                                    <motion.div
                                        variants={staggerContainer(0.05, 0.2)}
                                        initial="hidden"
                                        whileInView="visible"
                                        viewport={viewport}
                                        className="flex flex-wrap gap-2"
                                    >
                                        {group.skills.map((skill) => (
                                            <motion.span
                                                key={skill}
                                                variants={popIn()}
                                                whileHover={{ scale: 1.12, y: -3, backgroundColor: "#3b0764" }}
                                                className="rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-400"
                                            >
                                                {skill}
                                            </motion.span>
                                        ))}
                                    </motion.div>
                                </motion.div>
                            </TiltCard>
                        </motion.div>
                    )
                })}
            </motion.div>
        </section>
    )
}

export default Skills
