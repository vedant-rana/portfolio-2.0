"use client";

import { motion } from "framer-motion";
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

export default function Footer() {
    return (
        <footer className="border-t border-card-border bg-navy">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Social Icons */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map((social) => (
                            <motion.a
                                key={social.label}
                                href={social.href}
                                aria-label={social.label}
                                whileHover={{ scale: 1.1, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-10 h-10 rounded-full border border-card-border flex items-center justify-center text-muted hover:text-accent hover:border-accent/50 transition-all duration-300"
                            >
                                <social.icon size={18} />
                            </motion.a>
                        ))}
                    </div>

                    {/* Copyright */}
                    <p className="text-muted text-sm">
                        © 2024 Leo Carter. All rights reserved.
                    </p>

                    {/* Legal Links */}
                    <div className="flex items-center gap-6">
                        <a
                            href="#"
                            className="text-muted hover:text-white text-sm transition-colors duration-200"
                        >
                            Privacy Policy
                        </a>
                        <a
                            href="#"
                            className="text-muted hover:text-white text-sm transition-colors duration-200"
                        >
                            Terms of Service
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
