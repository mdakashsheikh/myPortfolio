"use client"

import { CONTACT } from "../constants"
import { motion } from "framer-motion"
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa"
import Magnetic from "./animations/Magnetic"
import SectionHeading from "./animations/SectionHeading"
import { fadeIn, staggerContainer, viewport } from "../utils/motion"

const Contact = () => {
    return (
        <section id="contact" aria-label="Contact" className="border-b border-neutral-900 pb-20">
            <SectionHeading title="Get in" highlight="Touch" />
            <motion.div
                variants={staggerContainer(0.15)}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                className="flex flex-col items-center text-center tracking-tighter"
            >
                <motion.p variants={fadeIn("up")} className="my-4 flex items-center gap-2">
                    <motion.span
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="text-pink-400"
                    >
                        <FaMapMarkerAlt />
                    </motion.span>
                    {CONTACT.address}
                </motion.p>
                <motion.p variants={fadeIn("up")} className="my-4 flex items-center gap-2">
                    <motion.span
                        animate={{ rotate: [0, -8, 8, -8, 0] }}
                        transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 4 }}
                        className="text-purple-400"
                    >
                        <FaPhoneAlt />
                    </motion.span>
                    <a href={`tel:${CONTACT.phoneNo}`} className="transition-colors hover:text-purple-300">
                        {CONTACT.phoneNo}
                    </a>
                </motion.p>
                <motion.a
                    variants={fadeIn("up")}
                    whileHover={{ scale: 1.08, color: "#22d3ee" }}
                    whileTap={{ scale: 0.95 }}
                    href={`mailto:${CONTACT.email}`}
                    className="group relative flex items-center gap-2 pb-1"
                >
                    <FaEnvelope className="text-cyan-400" />
                    {CONTACT.email}
                    {/* Underline that grows from the center on hover */}
                    <span className="absolute bottom-0 left-0 h-px w-full bg-neutral-300" />
                    <span className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-gradient-to-r from-pink-400 via-purple-500 to-cyan-400 transition-all duration-300 group-hover:w-full" />
                </motion.a>
                <motion.div variants={fadeIn("up")} className="mt-8 flex gap-4">
                    {[
                        { href: CONTACT.linkedin, icon: FaLinkedin, label: "LinkedIn" },
                        { href: CONTACT.github, icon: FaGithub, label: "GitHub" },
                    ].map(({ href, icon: Icon, label }) => (
                        <Magnetic key={label}>
                            <motion.a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.08, y: -3, boxShadow: "0 0 25px rgba(168,85,247,0.45)" }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center gap-2 rounded-full border border-neutral-700 px-5 py-2 text-sm"
                            >
                                <Icon className="text-lg" />
                                {label}
                            </motion.a>
                        </Magnetic>
                    ))}
                </motion.div>
            </motion.div>
        </section>
    )
}

export default Contact
