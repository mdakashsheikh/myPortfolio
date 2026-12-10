import { HERO_CONTENT } from "../constants"
import profilePic from "../assets/akashProfile.webp"
import { motion, type Variants } from "framer-motion"
import RotatingText from "./animations/RotatingText"
import TiltCard from "./animations/TiltCard"
import { fadeIn } from "../utils/motion"

const NAME = "Akash Sheikh"
const ROLES = ["Software Engineer", "Full Stack Developer", "React Developer", "Problem Solver"]

const nameContainer: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.06 } },
}

const nameLetter: Variants = {
    hidden: { opacity: 0, y: 80, rotate: 12 },
    visible: { opacity: 1, y: 0, rotate: 0, transition: { type: "spring", damping: 12, stiffness: 180 } },
}

const Hero = () => {
    return (
        <section id="home" aria-label="Introduction" className="border-b border-neutral-900 pb-4 lg:mb-35">
            <div className="flex flex-wrap ">
                <div className="w-full mb-10 lg:w-1/2 ">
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
                                    whileHover={{ y: -12, color: "#c084fc", transition: { duration: 0.2 } }}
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
                            transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1.5, ease: "easeInOut" }}
                        />
                    </motion.a>
                </div>

                <div className="w-full lg:w-1/2 lg:p-8">
                    <div className="flex justify-center ">
                        <motion.div
                            initial={{ x: 100, opacity: 0, scale: 0.8 }}
                            animate={{ x: 0, opacity: 1, scale: 1 }}
                            transition={{ type: "spring", duration: 1.2, delay: 1.2, bounce: 0.3 }}
                        >
                            <motion.div
                                animate={{ y: [0, -15, 0] }}
                                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                            >
                                <TiltCard className="relative overflow-hidden rounded-2xl p-[3px] shadow-[0_0_40px_rgba(168,85,247,0.35)]">
                                    {/* Spinning gradient, clipped to a border around the photo */}
                                    <motion.div
                                        className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,#f472b6,#a855f7,#22d3ee,#f472b6)]"
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                                    />
                                    <img
                                        src={profilePic}
                                        alt="Akash Sheikh, Software Engineer and Full Stack Developer"
                                        width={450}
                                        height={523}
                                        fetchPriority="high"
                                        className="relative block h-auto w-[450px] rounded-2xl"
                                    />
                                </TiltCard>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero
