"use client";

import { motion } from "framer-motion";
import StackIcon from "tech-stack-icons";
import SkillBadge from "./SkillBadge";

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.5,
            delay: i * 0.15,
            ease: "easeOut",
        },
    }),
};

export default function SkillCategoryCard({ category, index }) {
    return (
        <motion.div
            custom={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -6, scale: 1.02 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="glass-card glow-hover p-6"
        >
            {/* Icon + Title */}
            <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0">
                    {category.icon && (
                        <StackIcon
                            name={category.icon}
                            className="w-6 h-6"
                        />
                    )}
                </div>
                <h3 className="text-white font-semibold text-lg">
                    {category.category}
                </h3>
            </div>

            {/* Skill Badges */}
            <div className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                    <SkillBadge key={item.name} icon={item.icon}>
                        {item.name}
                    </SkillBadge>
                ))}
            </div>
        </motion.div>
    );
}
