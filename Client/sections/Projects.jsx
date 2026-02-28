"use client";

import SectionWrapper from "@/components/SectionWrapper";
import ProjectCard from "@/components/ProjectCard";
import projects from "@/data/projects.json";

export default function Projects() {
    return (
        <SectionWrapper id="projects">
            <h2 className="section-heading">Projects</h2>
            <p className="section-subheading">
                A selection of recent work showcasing my expertise in development,
                design, and problem-solving.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                ))}
            </div>
        </SectionWrapper>
    );
}
