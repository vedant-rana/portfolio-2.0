"use client";

import { motion } from "framer-motion";

export default function SkillBadge({
    children,
    icon: Icon,
    className = "",
    animated = false,
}) {
    return (
        <motion.span
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
            className={`group/badge inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium bg-accent/10 text-accent border border-accent/20 cursor-pointer transition-all duration-300 hover:bg-accent/20 hover:border-accent/40 hover:text-white hover:shadow-glow ${
                animated ? "animate-glow-pulse" : ""
            } ${className}`}
        >
            {Icon && (
                <Icon
                    size={14}
                    className="flex-shrink-0 transition-transform duration-300 group-hover/badge:rotate-12"
                />
            )}
            {children}
        </motion.span>
    );
}
