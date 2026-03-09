"use client";

import { motion } from "framer-motion";
import Badge from "./Badge";

export default function RoleItem({ role, index, isLast }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="relative pl-8"
        >
            {/* Timeline connector */}
            <div className="absolute left-0 top-0 bottom-0 flex flex-col items-center">
                {/* Dot */}
                <div className="w-3 h-3 rounded-full bg-accent border-2 border-accent/50 shadow-glow mt-1.5 flex-shrink-0 z-10" />
                {/* Line */}
                {!isLast && (
                    <div className="w-px flex-1 bg-gradient-to-b from-accent/40 to-accent/10 mt-1" />
                )}
            </div>

            {/* Content */}
            <div className="pb-8">
                <h4 className="text-white font-semibold text-base mb-1">
                    {role.title}
                </h4>
                <p className="text-accent text-sm font-medium mb-3">
                    {role.duration}
                </p>
                <p className="text-muted text-sm leading-relaxed mb-4">
                    {role.description}
                </p>
                <div className="flex flex-wrap gap-2">
                    {role.skills.map((skill) => (
                        <Badge key={skill}>{skill}</Badge>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
