"use client";

import { motion } from "framer-motion";
import StackIcon from "tech-stack-icons";

export default function SkillBadge({
    children,
    icon,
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
            {icon && (
                <StackIcon
                    name={icon}
                    className="w-3.5 h-3.5 flex-shrink-0 transition-transform duration-300 group-hover/badge:rotate-12"
                />
            )}
            {children}
        </motion.span>
    );
}
