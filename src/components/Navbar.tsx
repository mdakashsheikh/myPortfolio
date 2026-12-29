"use client"

import Image from "next/image"
import logo from "../assets/akashL.webp"
import { FaLinkedin, FaGithub, FaMediumM } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import { motion } from "framer-motion"
import { EASE_OUT, popIn, staggerContainer } from "../utils/motion"

const socials = [
    { href: "https://www.linkedin.com/in/nmakash/", icon: FaLinkedin, label: "LinkedIn" },
    { href: "https://github.com/mdakashsheikh", icon: FaGithub, label: "GitHub" },
    { href: "https://x.com/sheikh_akash25", icon: FaXTwitter, label: "X (Twitter)" },
    { href: "https://medium.com/@nmakashsheikh", icon: FaMediumM, label: "Medium" },
]

const Navbar = () => {
    return (
        <motion.nav
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1.2, ease: EASE_OUT }}
            className="mb-20 flex items-center justify-between py-6"
        >
            <motion.div
                className="flex flex-shrink-0 items-center"
                initial={{ rotate: -30, scale: 0.7 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ duration: 1.3, delay: 0.2, ease: EASE_OUT }}
                whileHover={{ rotate: 360, scale: 1.1, transition: { duration: 1.4, ease: "easeInOut" } }}
            >
                <Image src={logo} alt="Akash Sheikh logo" width={80} height={80} className="mx-2 h-20 w-20"/>
            </motion.div>

            <motion.div
                variants={staggerContainer(0.12, 0.4)}
                initial="hidden"
                animate="visible"
                className="m-8 flex items-center justify-center gap-4 text-2xl"
            >
                {socials.map(({ href, icon: Icon, label }) => (
                    <motion.a
                        key={label}
                        variants={popIn()}
                        whileHover={{ scale: 1.2, color: "#c084fc" }}
                        whileTap={{ scale: 0.9 }}
                        target="_blank"
                        rel="noopener noreferrer"
                        href={href}
                        aria-label={label}
                    >
                        <Icon/>
                    </motion.a>
                ))}
            </motion.div>
        </motion.nav>
    )
}

export default Navbar
