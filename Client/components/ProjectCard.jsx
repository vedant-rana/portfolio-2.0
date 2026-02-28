"use client";

import { motion } from "framer-motion";
import Badge from "./Badge";

export default function ProjectCard({ project, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="group relative overflow-hidden rounded-2xl border border-card-border bg-card transition-all duration-300 hover:border-accent/30 hover:shadow-glow cursor-pointer"
        >
            {/* Project Image */}
            <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-br from-card via-dark-700 to-card">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-accent2/5" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                        <svg
                            className="w-10 h-10 text-accent/60"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                            />
                        </svg>
                    </div>
                </div>
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Project Info */}
            <div className="p-5">
                <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-accent transition-colors duration-300">
                    {project.title}
                </h3>
                <p className="text-muted text-sm mb-4 line-clamp-2">
                    {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
