"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import SkillsStats from "@/components/SkillsStats";
import SkillCategoryCard from "@/components/SkillCategoryCard";
import SkillBadge from "@/components/SkillBadge";
import { skillStats, skillCategories, exploringItems } from "@/data/skillsData";
import { HiSparkles } from "react-icons/hi";

export default function SkillsSection() {
    return (
        <SectionWrapper id="skills">
            <h2 className="section-heading">Skills &amp; Technologies</h2>
            <p className="section-subheading">
                Technologies and tools I use to build scalable backend systems
                and modern web applications.
            </p>

            {/* Part 1 — Stats Overview */}
            <SkillsStats stats={skillStats} />

            {/* Part 2 — Category Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                {skillCategories.map((cat, index) => (
                    <SkillCategoryCard
                        key={cat.category}
                        category={cat}
                        index={index}
                    />
                ))}
            </div>

            {/* Part 3 — Currently Exploring */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass-card rounded-2xl p-6 md:p-8 text-center"
            >
                <div className="flex items-center justify-center gap-2 mb-6">
                    <HiSparkles className="text-accent" size={20} />
                    <h3 className="text-white font-semibold text-lg">
                        Currently Exploring
                    </h3>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                    {exploringItems.map((item, index) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{
                                duration: 0.4,
                                delay: index * 0.1,
                            }}
                            animate={{
                                y: [0, -6, 0],
                            }}
                            style={{
                                animation: `float ${3 + index * 0.5}s ease-in-out infinite`,
                            }}
                        >
                            <SkillBadge
                                icon={item.icon}
                                className="text-sm px-4 py-2"
                            >
                                {item.name}
                            </SkillBadge>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </SectionWrapper>
    );
}
