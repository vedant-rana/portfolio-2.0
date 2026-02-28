"use client";

import { motion } from "framer-motion";

export default function Timeline({ items }) {
    return (
        <div className="w-full">
            {/* Header Row */}
            <div className="grid grid-cols-3 gap-4 pb-4 border-b border-card-border mb-2">
                <span className="text-muted text-sm font-medium uppercase tracking-wider">
                    Role
                </span>
                <span className="text-muted text-sm font-medium uppercase tracking-wider">
                    Company
                </span>
                <span className="text-muted text-sm font-medium uppercase tracking-wider text-right">
                    Year
                </span>
            </div>

            {/* Experience Rows */}
            {items.map((item, index) => (
                <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="group grid grid-cols-3 gap-4 py-4 border-b border-card-border/50 hover:bg-accent/5 hover:border-accent/20 transition-all duration-300 px-2 -mx-2 rounded-lg cursor-pointer"
                >
                    <span className="text-white font-medium text-sm md:text-base group-hover:text-accent transition-colors">
                        {item.role}
                    </span>
                    <span className="text-muted text-sm md:text-base">
                        {item.company}
                    </span>
                    <span className="text-muted text-sm md:text-base text-right">
                        {item.year}
                    </span>
                </motion.div>
            ))}
        </div>
    );
}
