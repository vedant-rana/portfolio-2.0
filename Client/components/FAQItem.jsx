"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiPlus, HiMinus } from "react-icons/hi";

export default function FAQItem({ question, answer, index }) {
    const [isOpen, setIsOpen] = useState(index === 0);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`border rounded-xl overflow-hidden transition-all duration-300 ${isOpen
                    ? "border-accent/30 bg-card/80"
                    : "border-card-border bg-card/40 hover:border-card-border"
                }`}
        >
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-5 md:p-6 text-left cursor-pointer"
            >
                <span className="text-white font-medium text-sm md:text-base pr-4">
                    {question}
                </span>
                <span className="flex-shrink-0 w-8 h-8 rounded-full border border-card-border flex items-center justify-center text-accent">
                    {isOpen ? <HiMinus size={16} /> : <HiPlus size={16} />}
                </span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <div className="px-5 md:px-6 pb-5 md:pb-6">
                            <p className="text-muted text-sm md:text-base leading-relaxed">
                                {answer}
                            </p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
