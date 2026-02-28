"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import Card from "@/components/Card";
import skills from "@/data/skills.json";
import { HiCode, HiDeviceMobile, HiCursorClick } from "react-icons/hi";

const iconMap = {
    HiCode: HiCode,
    HiDeviceMobile: HiDeviceMobile,
    HiCursorClick: HiCursorClick,
};

export default function Services() {
    return (
        <SectionWrapper id="services">
            <h2 className="section-heading">Services</h2>
            <p className="section-subheading">
                Specialized solutions crafted to bring your vision to life — from web
                development to design.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {skills.map((skill, index) => {
                    const IconComponent = iconMap[skill.icon];
                    return (
                        <motion.div
                            key={skill.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                        >
                            <Card className="h-full text-center md:text-left">
                                {/* Icon Container */}
                                <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-accent/5 border border-accent/10 flex items-center justify-center mx-auto md:mx-0 mb-5">
                                    {IconComponent && (
                                        <IconComponent className="text-accent" size={32} />
                                    )}
                                </div>

                                <h3 className="text-white font-semibold text-lg mb-3">
                                    {skill.title}
                                </h3>
                                <p className="text-muted text-sm leading-relaxed">
                                    {skill.description}
                                </p>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>
        </SectionWrapper>
    );
}
