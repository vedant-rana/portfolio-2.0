"use client";

import { motion } from "framer-motion";

export default function Button({
    children,
    variant = "primary",
    size = "md",
    className = "",
    onClick,
    href,
}) {
    const baseStyles =
        "inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 cursor-pointer";

    const variants = {
        primary:
            "bg-accent text-navy hover:bg-accent/90 hover:shadow-glow",
        outline:
            "border border-card-border text-text hover:border-accent/50 hover:text-white hover:shadow-glow",
        ghost:
            "text-muted hover:text-white hover:bg-card",
    };

    const sizes = {
        sm: "px-5 py-2 text-sm",
        md: "px-6 py-2.5 text-sm",
        lg: "px-8 py-3 text-base",
    };

    const combinedClasses = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

    const MotionComponent = href ? motion.a : motion.button;

    return (
        <MotionComponent
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className={combinedClasses}
            onClick={onClick}
            href={href}
        >
            {children}
        </MotionComponent>
    );
}
