"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import CompanyCard from "@/components/CompanyCard";
import ExperienceModal from "@/components/ExperienceModal";
import experiences from "@/data/experiences";

export default function ExperienceSection() {
    const [selectedCompany, setSelectedCompany] = useState(null);

    return (
        <SectionWrapper id="experience">
            <h2 className="section-heading">Experience</h2>
            <p className="section-subheading">
                A timeline of companies I&apos;ve worked with and the key skills
                developed along the journey.
            </p>

            {/* Timeline Container */}
            <div className="relative">
                {/* Vertical timeline line — Desktop: center, Mobile: left */}
                <div className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px md:-translate-x-px">
                    <div className="w-full h-full bg-gradient-to-b from-accent/50 via-accent/20 to-transparent" />
                </div>

                {/* Timeline dots at each card position */}
                <div className="flex flex-col gap-10 md:gap-14">
                    {experiences.map((exp, index) => (
                        <div key={exp.id} className="relative">
                            {/* Timeline dot — Desktop: center, Mobile: left */}
                            <motion.div
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.4,
                                    delay: index * 0.15,
                                    type: "spring",
                                    stiffness: 300,
                                }}
                                className="absolute left-5 md:left-1/2 top-6 -translate-x-1/2 z-10"
                            >
                                <div className="w-4 h-4 rounded-full bg-accent border-4 border-navy shadow-glow" />
                            </motion.div>

                            <CompanyCard
                                experience={exp}
                                index={index}
                                onClick={() => setSelectedCompany(exp)}
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            <ExperienceModal
                experience={selectedCompany}
                isOpen={!!selectedCompany}
                onClose={() => setSelectedCompany(null)}
            />
        </SectionWrapper>
    );
}
