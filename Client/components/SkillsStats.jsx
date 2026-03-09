"use client";

import { motion } from "framer-motion";

export default function SkillsStats({ stats }) {
    return (
        <div className="glass-card rounded-2xl p-6 md:p-8 mb-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                {stats.map((stat, index) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        whileHover={{ y: -3 }}
                        className="text-center cursor-default"
                    >
                        <p className="text-2xl md:text-3xl font-bold text-white mb-1">
                            {stat.value}
                        </p>
                        <p className="text-muted text-xs md:text-sm">
                            {stat.label}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
