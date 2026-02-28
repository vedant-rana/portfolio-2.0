"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";

const stats = [
    { value: "10+", label: "Years of Experience" },
    { value: "140+", label: "Projects Completed" },
    { value: "500+", label: "Satisfied Clients" },
    { value: "1M+", label: "Coding Hours" },
];

export default function Stats() {
    return (
        <section className="py-8 md:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="glass-card rounded-2xl p-6 md:p-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="text-center"
                            >
                                <p className="text-3xl md:text-4xl font-bold text-white mb-1">
                                    {stat.value}
                                </p>
                                <p className="text-muted text-xs md:text-sm">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
