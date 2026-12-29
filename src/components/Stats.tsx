"use client"

import { useEffect, useRef, useState } from "react"
import { animate, motion, useInView } from "framer-motion"
import { STATS, type Stat } from "../constants"
import { fadeIn, staggerContainer, viewport } from "../utils/motion"

/** Number that counts up from 0 the first time it scrolls into view. */
const Counter = ({ value, suffix }: Pick<Stat, "value" | "suffix">) => {
    const ref = useRef<HTMLSpanElement>(null)
    const inView = useInView(ref, { once: true })
    const [display, setDisplay] = useState(0)

    useEffect(() => {
        if (!inView) return
        const controls = animate(0, value, {
            duration: 3,
            ease: "easeOut",
            onUpdate: (v) => setDisplay(Math.round(v)),
        })
        return () => controls.stop()
    }, [inView, value])

    return (
        <span ref={ref}>
            {display}
            {suffix}
        </span>
    )
}

const Stats = () => {
    return (
        <motion.section
            aria-label="Career highlights"
            variants={staggerContainer(0.15)}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="grid grid-cols-2 gap-4 border-b border-neutral-900 py-16 lg:grid-cols-4"
        >
            {STATS.map((stat) => (
                <motion.div
                    key={stat.label}
                    variants={fadeIn("up")}
                    whileHover={{ y: -5, scale: 1.02, boxShadow: "0 0 30px rgba(168,85,247,0.35)" }}
                    className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-6 text-center backdrop-blur"
                >
                    <p className="bg-gradient-to-r from-pink-300 via-purple-400 to-cyan-300 bg-clip-text text-4xl font-bold text-transparent lg:text-5xl">
                        <Counter value={stat.value} suffix={stat.suffix} />
                    </p>
                    <p className="mt-2 text-sm text-neutral-400">{stat.label}</p>
                </motion.div>
            ))}
        </motion.section>
    )
}

export default Stats
