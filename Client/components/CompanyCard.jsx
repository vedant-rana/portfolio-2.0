"use client";

import { motion } from "framer-motion";
import Badge from "./Badge";
import Button from "./Button";
import { HiLocationMarker } from "react-icons/hi";

export default function CompanyCard({ experience, index, onClick }) {
    const isEven = index % 2 === 0;

    return (
        <div className="relative flex items-start gap-6 md:gap-10">
            {/* Desktop: alternating layout */}
            <div
                className={`hidden md:flex w-full items-start ${
                    isEven ? "flex-row" : "flex-row-reverse"
                }`}
            >
                {/* Card side */}
                <div className="w-[calc(50%-24px)]">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.15 }}
                        whileHover={{ y: -5 }}
                        onClick={onClick}
                        className="group relative overflow-hidden rounded-2xl border border-card-border bg-card/80 backdrop-blur-md p-6 transition-all duration-300 hover:border-accent/30 hover:shadow-glow cursor-pointer"
                    >
                        {/* Company Name */}
                        <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-accent transition-colors duration-300">
                            {experience.company}
                        </h3>

                        {/* Duration & Location */}
                        <div className="flex flex-wrap items-center gap-3 mb-3">
                            <span className="text-accent text-sm font-medium">
                                {experience.duration}
                            </span>
                            {experience.location && (
                                <span className="inline-flex items-center gap-1 text-muted text-xs">
                                    <HiLocationMarker className="text-accent/60" size={12} />
                                    {experience.location}
                                </span>
                            )}
                        </div>

                        {/* Summary */}
                        <p className="text-muted text-sm leading-relaxed mb-4">
                            {experience.summary}
                        </p>

                        {/* Highlights */}
                        <div className="flex flex-wrap gap-2 mb-5">
                            {experience.highlights.map((skill) => (
                                <Badge key={skill}>{skill}</Badge>
                            ))}
                        </div>

                        {/* CTA */}
                        <Button variant="outline" size="sm" onClick={onClick}>
                            View Roles →
                        </Button>
                    </motion.div>
                </div>

                {/* Center spacer for the timeline line */}
                <div className="w-12 flex-shrink-0" />

                {/* Empty side */}
                <div className="w-[calc(50%-24px)]" />
            </div>

            {/* Mobile: single column */}
            <div className="md:hidden w-full pl-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.15 }}
                    whileHover={{ y: -3 }}
                    onClick={onClick}
                    className="group relative overflow-hidden rounded-2xl border border-card-border bg-card/80 backdrop-blur-md p-5 transition-all duration-300 hover:border-accent/30 hover:shadow-glow cursor-pointer"
                >
                    <h3 className="text-white font-semibold text-base mb-1 group-hover:text-accent transition-colors duration-300">
                        {experience.company}
                    </h3>

                    <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="text-accent text-sm font-medium">
                            {experience.duration}
                        </span>
                        {experience.location && (
                            <span className="inline-flex items-center gap-1 text-muted text-xs">
                                <HiLocationMarker className="text-accent/60" size={12} />
                                {experience.location}
                            </span>
                        )}
                    </div>

                    <p className="text-muted text-sm leading-relaxed mb-4">
                        {experience.summary}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                        {experience.highlights.map((skill) => (
                            <Badge key={skill}>{skill}</Badge>
                        ))}
                    </div>

                    <Button variant="outline" size="sm" onClick={onClick}>
                        View Roles →
                    </Button>
                </motion.div>
            </div>
        </div>
    );
}
