"use client";

import { motion } from "framer-motion";
import Button from "@/components/Button";
import { FaUser } from "react-icons/fa6";

const stats = [
    { value: "1M+", label: "Coding Hours", delay: 0 },
    { value: "500+", label: "Satisfied Clients", delay: 0.8 },
    { value: "140+", label: "Projects Completed", delay: 0.4 },
    { value: "10+", label: "Years of Experience", delay: 1.2 },
];

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background gradient effects */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
                <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-accent2/5 rounded-full blur-3xl" />
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.2 }}
                            className="text-muted text-base md:text-lg mb-4"
                        >
                            Hi! I&apos;m Leo Carter, building
                        </motion.p>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
                        >
                            Digital{" "}
                            <span className="gradient-text">Experiences.</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.6 }}
                            className="text-muted text-base md:text-lg max-w-md mb-8 leading-relaxed"
                        >
                            From prototypes to production-ready systems, I turn ideas into
                            scalable, user-focused products.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Button variant="primary" size="lg">
                                Let&apos;s Connect
                            </Button>
                            <Button variant="outline" size="lg">
                                See My Work
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* Right Content - Developer Image + Stats */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                        className="relative flex justify-center"
                    >
                        {/* Developer Image Placeholder with Glow */}
                        <div className="relative">
                            {/* Circular Glow */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-accent/10 blur-2xl animate-glow-pulse" />
                            </div>

                            {/* Developer Silhouette */}
                            <div className="relative w-56 h-72 md:w-72 md:h-96 rounded-2xl bg-gradient-to-b from-card to-dark-700 border border-card-border overflow-hidden flex items-end justify-center">
                                <div className="absolute inset-0 bg-gradient-to-t from-navy via-transparent to-transparent z-10" />
                                <FaUser className="text-muted/20 mb-8 z-0" size={120} />
                            </div>

                            {/* Floating Stat Cards */}
                            {stats.map((stat, index) => {
                                const positions = [
                                    "top-4 -right-8 md:top-8 md:-right-16",
                                    "top-1/4 -left-12 md:top-1/4 md:-left-20",
                                    "-bottom-4 -left-8 md:-bottom-6 md:-left-16",
                                    "bottom-1/4 -right-6 md:bottom-1/4 md:-right-14",
                                ];
                                return (
                                    <motion.div
                                        key={stat.label}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.8 + stat.delay * 0.3, duration: 0.5 }}
                                        className={`absolute ${positions[index]} z-20`}
                                    >
                                        <div
                                            className={`glass-card px-4 py-3 text-center min-w-[100px] md:min-w-[120px] ${index % 2 === 0 ? "animate-float" : "animate-float-delayed"
                                                }`}
                                        >
                                            <p className="text-white font-bold text-lg md:text-xl">
                                                {stat.value}
                                            </p>
                                            <p className="text-muted text-xs">{stat.label}</p>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
