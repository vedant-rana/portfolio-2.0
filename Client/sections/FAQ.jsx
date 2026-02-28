"use client";

import SectionWrapper from "@/components/SectionWrapper";
import FAQItem from "@/components/FAQItem";

const faqData = [
    {
        question: "What kind of projects do you work on?",
        answer:
            "I specialize in web development, cross-platform applications, and UI/UX solutions — from prototypes to production-ready products.",
    },
    {
        question: "What is your development process?",
        answer:
            "I follow an agile approach starting with discovery and planning, then design, development, testing, and deployment. I maintain close communication throughout the project.",
    },
    {
        question: "How long does a typical project take?",
        answer:
            "Project timelines vary based on complexity. A standard website takes 2-4 weeks, while complex applications can take 2-3 months. I always provide a detailed timeline before starting.",
    },
    {
        question: "Do you offer ongoing support?",
        answer:
            "Yes, I offer ongoing maintenance and support packages. This includes bug fixes, performance optimization, and feature updates to keep your product running smoothly.",
    },
    {
        question: "What technologies do you work with?",
        answer:
            "I primarily work with React, Next.js, Node.js, TypeScript, and various cloud services. I'm always learning and adapting to new technologies as needed.",
    },
];

export default function FAQ() {
    return (
        <SectionWrapper id="faqs">
            <h2 className="section-heading">Frequently Asked Questions</h2>
            <p className="section-subheading">
                Answers to common questions about my work and process.
            </p>

            <div className="max-w-3xl mx-auto space-y-4">
                {faqData.map((faq, index) => (
                    <FAQItem
                        key={index}
                        question={faq.question}
                        answer={faq.answer}
                        index={index}
                    />
                ))}
            </div>
        </SectionWrapper>
    );
}
