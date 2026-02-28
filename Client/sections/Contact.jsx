"use client";

import { motion } from "framer-motion";
import Button from "@/components/Button";
import {
    FaInstagram,
    FaLinkedinIn,
    FaGithub,
    FaXTwitter,
} from "react-icons/fa6";

const socialLinks = [
    { icon: FaInstagram, href: "#", label: "Instagram" },
    { icon: FaLinkedinIn, href: "#", label: "LinkedIn" },
    { icon: FaGithub, href: "#", label: "GitHub" },
    { icon: FaXTwitter, href: "#", label: "X" },
];

export default function Contact() {
    return (
        <section id="contact" className="py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-accent/20 via-accent/10 to-accent2/10 border border-accent/20 p-8 md:p-16 text-center"
                >
                    {/* Background glow effects */}
                    <div className="absolute top-0 left-1/4 w-64 h-64 bg-accent/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-accent2/10 rounded-full blur-3xl" />

                    <div className="relative z-10">
                        {/* Social Icons */}
                        <div className="flex items-center justify-center gap-4 mb-8">
                            {socialLinks.map((social) => (
                                <motion.a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    whileHover={{ scale: 1.15, y: -3 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-accent hover:border-accent/50 transition-all duration-300 bg-white/5 backdrop-blur-sm"
                                >
                                    <social.icon size={18} />
                                </motion.a>
                            ))}
                        </div>

                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                            Ready to start?
                        </h2>
                        <p className="text-muted text-base md:text-lg max-w-lg mx-auto mb-8">
                            Let&apos;s bring your ideas to life with clean code and stunning
                            design.
                        </p>

                        <Button variant="primary" size="lg">
                            Let&apos;s Connect
                        </Button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
