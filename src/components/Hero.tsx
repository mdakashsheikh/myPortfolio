"use client"

import { useRef } from "react"
import { HERO_CONTENT } from "../constants"
import Image from "next/image"
import profilePic from "../assets/akashProfile.webp"
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion"
import Magnetic from "./animations/Magnetic"
import RotatingText from "./animations/RotatingText"
import TiltCard from "./animations/TiltCard"
import { EASE_OUT, fadeIn } from "../utils/motion"

const NAME = "Akash Sheikh"
const ROLES = ["Software Engineer", "Full Stack Developer", "React Developer", "Problem Solver"]

const nameContainer: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
}

const nameLetter: Variants = {
    hidden: { opacity: 0, y: 40, rotate: 4 },
    visible: { opacity: 1, y: 0, rotate: 0, transition: { duration: 1.2, ease: EASE_OUT } },
}

const Hero = () => {
    const ref = useRef<HTMLElement>(null)
    const reduceMotion = useReducedMotion()
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
    // Leaving the hero: text drifts up and fades while the photo recedes.
    const textY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -80])
    const textOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.1])
    const photoScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 0.88])

    return (
        <section ref={ref} id="home" aria-label="Introduction" className="border-b border-neutral-900 pb-4 lg:mb-35">
            <div className="flex flex-wrap ">
                <motion.div style={{ y: textY, opacity: textOpacity }} className="w-full mb-10 lg:w-1/2 ">
                    <div className="flex flex-col items-center lg:items-start">
                        <motion.h1
                            variants={nameContainer}
                            initial="hidden"
                            animate="visible"
                            className="pb-16 text-6xl font-thin tracking-tight lg:mt-16 lg:text-8xl"
                        >
                            <span className="sr-only">{NAME}</span>
                            {NAME.split("").map((char, i) => (
                                <motion.span
                                    key={i}
                                    aria-hidden
                                    variants={nameLetter}
                                    whileHover={{ y: -8, color: "#c084fc", transition: { duration: 0.4 } }}
                                    className="inline-block"
                                >
                                    {char === " " ? "\u00A0" : char}
                                </motion.span>
                            ))}
                        </motion.h1>

                        <motion.span
                            variants={fadeIn("left", 0.8)}
                            initial="hidden"
                            animate="visible"
                            className="text-4xl tracking-tight"
                        >
                            <RotatingText
                                words={ROLES}
                                className="bg-gradient-to-r from-pink-300 via-slate-500 to-purple-500 bg-clip-text text-transparent"
                            />
                        </motion.span>

                        <motion.p
                            variants={fadeIn("up", 1.1)}
                            initial="hidden"
                            animate="visible"
                            className="my-2 max-w-xl py-6 font-light tracking-tighter"
                        >
                            {HERO_CONTENT}
                        </motion.p>
                    </div>

                    <Magnetic>
                        <motion.a
                            href="https://drive.google.com/file/d/1y5_NDTbj0toOL9YQsi38jWQ_OjnFkq5M/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="View Akash Sheikh's CV"
                            variants={fadeIn("up", 1.4)}
                            initial="hidden"
                            animate="visible"
                            whileHover={{ scale: 1.08, boxShadow: "0 0 25px rgba(59,130,246,0.7)" }}
                            whileTap={{ scale: 0.95 }}
                            className="relative inline-block overflow-hidden rounded-full bg-blue-500 px-8 py-2 text-white"
                        >
                            <span className="relative z-10">CV</span>
                            {/* Shine sweep across the button */}
                            <motion.span
                                className="absolute inset-y-0 -left-full w-1/2 skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent"
                                animate={{ left: ["-100%", "200%"] }}
                                transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 4, ease: "easeInOut" }}
                            />
                        </motion.a>
                    </Magnetic>
                </motion.div>

                <motion.div style={{ scale: photoScale }} className="w-full lg:w-1/2 lg:p-8">
                    <div className="flex justify-center ">
                        <motion.div
                            // Wipes upward; the negative end inset leaves room for the glow.
                            initial={{ opacity: 0, scale: 0.94, clipPath: "inset(100% 0% 0% 0%)" }}
                            animate={{ opacity: 1, scale: 1, clipPath: "inset(-20% -20% -20% -20%)" }}
                            transition={{ duration: 1.6, delay: 0.6, ease: EASE_OUT }}
                        >
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <TiltCard className="relative overflow-hidden rounded-2xl p-[3px] shadow-[0_0_40px_rgba(168,85,247,0.35)]">
                                    {/* Spinning gradient, clipped to a border around the photo */}
                                    <motion.div
                                        className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,#f472b6,#a855f7,#22d3ee,#f472b6)]"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
                                    />
                                    <Image
                                        src={profilePic}
                                        alt="Akash Sheikh, Software Engineer and Full Stack Developer"
                                        sizes="(max-width: 514px) calc(100vw - 64px), 450px"
                                        loading="eager"
                                        fetchPriority="high"
                                        className="relative block h-auto w-[450px] rounded-2xl"
                                    />
                                </TiltCard>
                            </motion.div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default Hero
