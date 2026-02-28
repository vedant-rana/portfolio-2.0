"use client";

import { motion } from "framer-motion";

export default function Card({ children, className = "", hover = true }) {
    return (
        <motion.div
            whileHover={hover ? { y: -5, scale: 1.02 } : {}}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`glass-card glow-hover p-6 ${className}`}
        >
            {children}
        </motion.div>
    );
}
