"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import {
    SiReact,
    SiNextdotjs,
    SiTypescript,
    SiTailwindcss,
    SiNodedotjs,
    SiFigma,
    SiGit,
    SiDocker,
    SiPython,
    SiPostgresql,
} from "react-icons/si";

const techStack = [
    { name: "React", icon: SiReact, color: "#61DAFB" },
    { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
    { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" },
    { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
    { name: "Python", icon: SiPython, color: "#3776AB" },
    { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
    { name: "Docker", icon: SiDocker, color: "#2496ED" },
    { name: "Figma", icon: SiFigma, color: "#F24E1E" },
    { name: "Git", icon: SiGit, color: "#F05032" },
];

export default function TechStack() {
    return (
        <SectionWrapper id="techstack">
            <h2 className="section-heading">Tech Stack</h2>
            <p className="section-subheading">
                Tools and technologies I use to bring ideas to life.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
                {techStack.map((tech, index) => (
                    <motion.div
                        key={tech.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                        whileHover={{ y: -4, scale: 1.05 }}
                        className="glass-card glow-hover px-5 py-3 flex items-center gap-3 cursor-pointer"
                    >
                        <tech.icon size={20} style={{ color: tech.color }} />
                        <span className="text-text text-sm font-medium">{tech.name}</span>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
}
