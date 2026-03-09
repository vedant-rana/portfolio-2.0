"use client";

import { useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiX, HiLocationMarker } from "react-icons/hi";
import RoleItem from "./RoleItem";

export default function ExperienceModal({ experience, isOpen, onClose }) {
    // ESC key support
    const handleKeyDown = useCallback(
        (e) => {
            if (e.key === "Escape") onClose();
        },
        [onClose]
    );

    useEffect(() => {
        if (isOpen) {
            document.addEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "hidden";
        }
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [isOpen, handleKeyDown]);

    if (typeof window === "undefined") return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && experience && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-navy/85 backdrop-blur-sm"
                    />

                    {/* Modal Panel */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                        className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto glass-card p-6 md:p-8 z-10 custom-scrollbar"
                    >
                        {/* Close Button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-muted hover:text-white transition-colors duration-200 p-1 rounded-lg hover:bg-card-border/50 cursor-pointer"
                            aria-label="Close modal"
                        >
                            <HiX size={20} />
                        </button>

                        {/* Header */}
                        <div className="mb-8 pr-8">
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                                {experience.company}
                            </h3>
                            <div className="flex flex-wrap items-center gap-3">
                                <span className="text-accent text-sm font-medium">
                                    {experience.duration}
                                </span>
                                {experience.location && (
                                    <span className="inline-flex items-center gap-1 text-muted text-sm">
                                        <HiLocationMarker
                                            className="text-accent/60"
                                            size={14}
                                        />
                                        {experience.location}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Roles Timeline */}
                        <div>
                            <h4 className="text-muted text-xs font-medium uppercase tracking-wider mb-6">
                                Roles & Responsibilities
                            </h4>
                            {experience.roles.map((role, index) => (
                                <RoleItem
                                    key={index}
                                    role={role}
                                    index={index}
                                    isLast={index === experience.roles.length - 1}
                                />
                            ))}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
}
