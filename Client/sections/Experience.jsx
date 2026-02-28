"use client";

import SectionWrapper from "@/components/SectionWrapper";
import Timeline from "@/components/Timeline";
import experience from "@/data/experience.json";

export default function Experience() {
    return (
        <SectionWrapper id="experience">
            <h2 className="section-heading">Experience</h2>
            <p className="section-subheading">
                A journey through roles and companies where I&apos;ve honed my skills and
                delivered impactful solutions.
            </p>

            <Timeline items={experience} />
        </SectionWrapper>
    );
}
