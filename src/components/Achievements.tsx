"use client"

import type { IconType } from "react-icons"
import { FaCode, FaMedal, FaExternalLinkAlt } from "react-icons/fa"
import { SiCodeforces, SiLeetcode } from "react-icons/si"
import { motion } from "framer-motion"
import { ACHIEVEMENTS } from "../constants"
import SectionHeading from "./animations/SectionHeading"
import TiltCard from "./animations/TiltCard"
import { fadeIn, staggerContainer, viewport } from "../utils/motion"

const ACHIEVEMENT_ICONS: IconType[] = [FaCode, FaMedal]
const LINK_ICONS: Record<string, IconType> = { Codeforces: SiCodeforces, LeetCode: SiLeetcode }

const Achievements = () => {
    return (
        <section id="achievements" aria-label="Achievements" className="border-b border-neutral-900 pb-24">
            <SectionHeading title="Achievements" />
            <motion.div
                variants={staggerContainer(0.2)}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                className="grid gap-6 md:grid-cols-2"
            >
                {ACHIEVEMENTS.map((item, i) => {
                    const Icon = ACHIEVEMENT_ICONS[i % ACHIEVEMENT_ICONS.length]
                    return (
                        <motion.div key={item.title} variants={fadeIn(i % 2 === 0 ? "right" : "left", 0, 1.3, 50)}>
                            <TiltCard glow max={8} className="h-full">
                                <motion.div
                                    whileHover={{ borderColor: "rgba(250,204,21,0.5)", boxShadow: "0 0 35px rgba(250,204,21,0.2)" }}
                                    className="flex h-full flex-col rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 backdrop-blur"
                                >
                                    <div className="mb-4 flex items-center justify-between">
                                        <motion.span
                                            animate={{ scale: [1, 1.06, 1], rotate: [0, 4, -4, 0] }}
                                            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                                            className="rounded-xl bg-gradient-to-br from-yellow-400/30 to-orange-500/30 p-3 text-2xl text-yellow-300"
                                        >
                                            <Icon />
                                        </motion.span>
                                        {item.year && (
                                            <span className="rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-400">
                                                {item.year}
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="text-lg font-semibold text-neutral-100">{item.title}</h3>
                                    <p className="mt-2 flex-1 text-neutral-400">{item.description}</p>
                                    {item.links && (
                                        <div className="mt-5 flex flex-wrap gap-3">
                                            {item.links.map((link) => {
                                                const LinkIcon = LINK_ICONS[link.label] ?? FaExternalLinkAlt
                                                return (
                                                    <motion.a
                                                        key={link.href}
                                                        href={link.href}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        whileHover={{ scale: 1.08, y: -2 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        className="flex items-center gap-2 rounded-full bg-neutral-800 px-4 py-2 text-sm text-neutral-200 transition-colors hover:bg-purple-900"
                                                    >
                                                        <LinkIcon />
                                                        {link.label}
                                                    </motion.a>
                                                )
                                            })}
                                        </div>
                                    )}
                                </motion.div>
                            </TiltCard>
                        </motion.div>
                    )
                })}
            </motion.div>
        </section>
    )
}

export default Achievements
