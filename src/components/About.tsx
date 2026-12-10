import { useEffect, useRef, useState } from "react"
import railwayPhoto from "../assets/akash-railway.webp"
import gardenPhoto from "../assets/akash-garden.webp"
import { ABOUT_TEXT } from "../constants"
import { AnimatePresence, motion, useScroll, useTransform, type Variants } from "framer-motion"
import SectionHeading from "./animations/SectionHeading"
import TiltCard from "./animations/TiltCard"
import { fadeIn, staggerContainer, viewport } from "../utils/motion"

// Inline spans can't be transformed, so sentences fade and un-blur only.
const sentenceReveal: Variants = {
    hidden: { opacity: 0, filter: "blur(6px)" },
    visible: { opacity: 1, filter: "blur(0px)", transition: { duration: 0.8 } },
}

const PHOTOS = [
    { src: railwayPhoto, alt: "Akash Sheikh standing on a railway track in Dhaka" },
    { src: gardenPhoto, alt: "Akash Sheikh standing under a mango tree" },
]
const SLIDE_MS = 4500

/** Crossfades between photos every few seconds. Pauses on hover; dots switch manually. */
const PhotoSlideshow = () => {
    const [index, setIndex] = useState(0)
    const [paused, setPaused] = useState(false)

    useEffect(() => {
        if (paused) return
        const id = setTimeout(() => setIndex((i) => (i + 1) % PHOTOS.length), SLIDE_MS)
        return () => clearTimeout(id)
    }, [index, paused])

    return (
        <motion.div
            onHoverStart={() => setPaused(true)}
            onHoverEnd={() => setPaused(false)}
            whileHover={{ scale: 1.03, boxShadow: "0 0 40px rgba(168,85,247,0.45)" }}
            transition={{ type: "spring", stiffness: 200 }}
            className="relative h-96 w-72 overflow-hidden rounded-2xl border border-neutral-800 sm:h-[28rem] sm:w-[21rem]"
        >
            <AnimatePresence initial={false}>
                <motion.img
                    key={PHOTOS[index].src}
                    src={PHOTOS[index].src}
                    alt={PHOTOS[index].alt}
                    width={900}
                    height={1200}
                    loading="lazy"
                    decoding="async"
                    initial={{ opacity: 0, scale: 1.12 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ opacity: { duration: 0.9 }, scale: { duration: SLIDE_MS / 1000 + 1, ease: "easeOut" } }}
                    className="absolute inset-0 h-full w-full object-cover"
                />
            </AnimatePresence>

            {/* Soft bottom fade so the dots stay readable */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-neutral-950/70 to-transparent" />

            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
                {PHOTOS.map((photo, i) => (
                    <button
                        key={photo.src}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`Show photo ${i + 1}`}
                        aria-current={i === index}
                        className="relative h-2 overflow-hidden rounded-full bg-white/30 transition-all duration-300"
                        style={{ width: i === index ? 28 : 8 }}
                    >
                        {i === index && (
                            // Progress fill shows time until the next photo.
                            <motion.span
                                key={`${index}-${paused}`}
                                className="absolute inset-y-0 left-0 rounded-full bg-white"
                                initial={{ width: paused ? "100%" : "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: paused ? 0 : SLIDE_MS / 1000, ease: "linear" }}
                            />
                        )}
                    </button>
                ))}
            </div>
        </motion.div>
    )
}

const About = () => {
    const ref = useRef<HTMLDivElement>(null)
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
    // Image drifts slower than the page for a parallax effect.
    const imageY = useTransform(scrollYProgress, [0, 1], [60, -60])

    // Reveal the paragraph sentence by sentence.
    const sentences = ABOUT_TEXT.match(/[^.]+\.?/g) ?? [ABOUT_TEXT]

    return (
        <section ref={ref} id="about" aria-label="About me" className="border-b border-neutral-900 pb-4">
            <SectionHeading title="About" highlight="Me" />

            <div className="flex flex-wrap">
                <motion.div
                    variants={fadeIn("right", 0, 1, 100)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    className="w-full lg:w-1/2 lg:p-8"
                >
                    <motion.div style={{ y: imageY }} className="flex items-center justify-center">
                        <TiltCard max={10}>
                            <PhotoSlideshow />
                        </TiltCard>
                    </motion.div>
                </motion.div>
                <motion.div
                    variants={staggerContainer(0.15, 0.2)}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    className="w-full lg:w-1/2"
                >
                    <div className="flex justify-center lg:justify-start">
                        <p className="my-2 max-w-xl py-6">
                            {sentences.map((sentence, i) => (
                                <motion.span key={i} variants={sentenceReveal}>
                                    {sentence}
                                </motion.span>
                            ))}
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}

export default About
