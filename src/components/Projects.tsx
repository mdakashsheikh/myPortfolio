"use client";

import { FaGithub, FaExternalLinkAlt, FaCheckCircle, FaCalendarAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { PROJECTS, type Project } from "../constants";
import SectionHeading from "./animations/SectionHeading";
import TiltCard from "./animations/TiltCard";
import { EASE_OUT, fadeIn, popIn, staggerContainer, viewport } from "../utils/motion";

const COVER_GRADIENTS = [
    "from-amber-500/40 via-orange-600/30 to-rose-700/40",
    "from-emerald-500/40 via-teal-600/30 to-cyan-700/40",
    "from-cyan-500/40 via-blue-600/30 to-purple-700/40",
    "from-pink-500/40 via-purple-600/30 to-indigo-700/40",
];

/** Screenshot if available, otherwise an animated gradient cover with an icon. */
const ProjectCover = ({ project, index }: { project: Project; index: number }) => {
    if (project.image) {
        return (
            <div className="group relative overflow-hidden rounded-2xl">
                <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-video w-full rounded-2xl object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-purple-600/40 to-cyan-400/30 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </div>
        );
    }

    const Icon = project.icon;
    return (
        <div
            className={`relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-neutral-800 bg-gradient-to-br ${COVER_GRADIENTS[index % COVER_GRADIENTS.length]}`}
        >
            {/* Slowly rotating rings */}
            {[0, 1, 2].map((ring) => (
                <motion.span
                    key={ring}
                    className="absolute rounded-full border border-white/10"
                    style={{ width: `${(ring + 1) * 30}%`, aspectRatio: "1" }}
                    animate={{ rotate: ring % 2 === 0 ? 360 : -360, scale: [1, 1.08, 1] }}
                    transition={{ duration: 30 + ring * 8, repeat: Infinity, ease: "linear" }}
                />
            ))}
            <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.2, rotate: 10 }}
                aria-hidden
                className="relative text-7xl text-white/90 drop-shadow-[0_0_20px_rgba(255,255,255,0.4)]"
            >
                <Icon />
            </motion.div>
        </div>
    );
};

const Projects = () => {
    return (
        <section id="projects" aria-label="Projects" className="border-b border-neutral-900 pb-4">
            <SectionHeading title="Projects" />

            <div className="flex flex-col gap-16">
                {PROJECTS.map((project, index) => {
                    const reversed = index % 2 === 1;
                    return (
                        <div
                            key={project.title}
                            className={`flex flex-col gap-8 lg:items-start ${reversed ? "lg:flex-row-reverse" : "lg:flex-row"}`}
                        >
                            {/* Cover flips in, tilts on hover */}
                            <motion.div
                                initial={{ opacity: 0, x: reversed ? 50 : -50, rotateY: reversed ? 20 : -20 }}
                                whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                                transition={{ duration: 1.4, ease: EASE_OUT }}
                                viewport={viewport}
                                style={{ transformPerspective: 900 }}
                                className="w-full lg:sticky lg:top-24 lg:w-5/12"
                            >
                                <TiltCard glow max={12}>
                                    <ProjectCover project={project} index={index} />
                                </TiltCard>
                            </motion.div>

                            {/* Details slide in from the other side */}
                            <motion.div
                                variants={staggerContainer(0.12)}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true, amount: 0.1 }}
                                className="w-full lg:w-7/12"
                            >
                                {project.period && (
                                    <motion.p
                                        variants={fadeIn(reversed ? "right" : "left", 0, 1.2, 50)}
                                        className="mb-2 flex items-center gap-2 text-sm text-neutral-400"
                                    >
                                        <FaCalendarAlt className="text-cyan-400" />
                                        {project.period}
                                    </motion.p>
                                )}
                                <motion.h3
                                    variants={fadeIn(reversed ? "right" : "left", 0, 1.2, 50)}
                                    className="mb-3 text-2xl font-semibold text-neutral-100"
                                >
                                    {project.title}
                                </motion.h3>
                                <motion.p
                                    variants={fadeIn(reversed ? "right" : "left", 0, 1.2, 50)}
                                    className="mb-6 text-neutral-400"
                                >
                                    {project.description}
                                </motion.p>

                                <ul className="mb-6 space-y-4">
                                    {project.features.map((feature) => (
                                        <motion.li
                                            key={feature.title}
                                            variants={fadeIn("up", 0, 1.1, 24)}
                                            whileHover={{ x: 6 }}
                                            className="flex gap-3 rounded-xl border border-transparent p-2 transition-colors hover:border-neutral-800 hover:bg-neutral-900/40"
                                        >
                                            <FaCheckCircle className="mt-1 shrink-0 text-purple-400" />
                                            <div>
                                                <p className="font-medium text-neutral-200">{feature.title}</p>
                                                <p className="text-sm text-neutral-400">{feature.description}</p>
                                            </div>
                                        </motion.li>
                                    ))}
                                </ul>

                                <motion.div variants={staggerContainer(0.07)} className="mb-6">
                                    {project.technologies.map((tech) => (
                                        <motion.span
                                            key={tech}
                                            variants={popIn()}
                                            whileHover={{ scale: 1.15, y: -3, backgroundColor: "#3b0764" }}
                                            className="mr-2 mb-2 inline-block rounded bg-neutral-900 px-2 py-1 text-sm font-medium text-purple-400"
                                        >
                                            {tech}
                                        </motion.span>
                                    ))}
                                </motion.div>

                                <motion.div variants={fadeIn("up")} className="flex flex-wrap gap-3">
                                    {project.github && (
                                        <motion.a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.06, boxShadow: "0 0 25px rgba(168,85,247,0.5)" }}
                                            whileTap={{ scale: 0.95 }}
                                            className="flex items-center gap-2 rounded-full border border-purple-500/50 px-5 py-2 text-sm text-neutral-100"
                                        >
                                            <FaGithub /> GitHub
                                        </motion.a>
                                    )}
                                    {project.liveDemo && (
                                        <motion.a
                                            href={project.liveDemo}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.06, boxShadow: "0 0 25px rgba(59,130,246,0.6)" }}
                                            whileTap={{ scale: 0.95 }}
                                            className="flex items-center gap-2 rounded-full bg-blue-500 px-5 py-2 text-sm text-white"
                                        >
                                            <FaExternalLinkAlt /> Live Demo
                                        </motion.a>
                                    )}
                                </motion.div>
                            </motion.div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Projects;
