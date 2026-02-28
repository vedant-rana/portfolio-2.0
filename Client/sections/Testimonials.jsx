"use client";

import SectionWrapper from "@/components/SectionWrapper";
import TestimonialCard from "@/components/TestimonialCard";
import testimonials from "@/data/testimonials.json";

export default function Testimonials() {
    return (
        <SectionWrapper id="testimonials">
            <h2 className="section-heading">Testimonials</h2>
            <p className="section-subheading">
                Feedback from clients and collaborators, reflecting my commitment to
                quality and reliability.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {testimonials.map((testimonial, index) => (
                    <TestimonialCard
                        key={testimonial.id}
                        testimonial={testimonial}
                        index={index}
                    />
                ))}
            </div>
        </SectionWrapper>
    );
}
