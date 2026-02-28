"use client";

import { motion } from "framer-motion";
import { FaUser } from "react-icons/fa6";

export default function TestimonialCard({ testimonial, index }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="glass-card glow-hover p-5 md:p-6 flex flex-col justify-between"
        >
            {/* Quote */}
            <p className="text-muted text-sm leading-relaxed mb-5">
                &ldquo;{testimonial.quote}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center">
                        <FaUser className="text-accent/60" size={14} />
                    </div>
                    <div>
                        <p className="text-white text-sm font-medium">
                            {testimonial.name}
                        </p>
                        <p className="text-muted text-xs">
                            {testimonial.role} @ {testimonial.company}
                        </p>
                    </div>
                </div>

                {testimonial.hasLogo && (
                    <span className="text-white/60 font-bold text-sm tracking-wide">
                        {testimonial.logoText}
                    </span>
                )}
            </div>
        </motion.div>
    );
}
