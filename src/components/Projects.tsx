"use client";

import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";
import { useLanguage } from "@/contexts/LanguageContext";

const Projects = () => {
    const { t } = useLanguage();

    return (
        <section id="projects" className="py-20 relative">
            <div className="container mx-auto px-4 max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary inline-block">
                        {t.projects.title}
                    </h2>
                    <p className="text-base-content/70 max-w-2xl mx-auto">
                        {t.projects.subtitle}
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {t.projects.items.map((project, index) => (
                        <motion.article
                            key={project.name}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass-panel p-8 rounded-3xl flex flex-col gap-4 hover:border-primary/30 transition-colors"
                        >
                            <div>
                                <span className="text-xs font-semibold uppercase tracking-widest text-secondary">
                                    {project.tag}
                                </span>
                                <h3 className="text-2xl font-bold mt-1">{project.name}</h3>
                            </div>
                            <p className="text-base-content/80 leading-relaxed">{project.description}</p>
                            <ul className="space-y-2">
                                {project.impact.map((item) => (
                                    <li key={item} className="flex items-start gap-2 text-base-content/90">
                                        <FaCheckCircle className="text-primary mt-1 shrink-0" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                            <div className="flex flex-wrap gap-2 mt-auto pt-2">
                                {project.stack.map((tech) => (
                                    <span key={tech} className="badge badge-outline badge-primary">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
