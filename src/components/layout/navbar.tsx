"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [mounted, setMounted] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        setMounted(true);

        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (!mounted) {
        // SSR-safe placeholder
        return (
            <nav className="fixed top-0 left-0 w-full z-50 bg-transparent">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center">
                    <Image
                        src="/images/logo.jpg"
                        width={50}
                        height={50}
                        alt="Logo"
                        className="rounded-full"
                        priority
                    />
                </div>
            </nav>
        );
    }

    const navLinks = [
        "Home",
        "Taxi Booking",
        "Tour Packages",
        "Gallery",
        "About Us",
        "Contact Us",
    ];

    return (
        <motion.nav
            initial={{ backgroundColor: "rgba(0,0,0,0)" }}
            animate={{
                backgroundColor: isScrolled ? "rgba(0,0,0,0.8)" : "rgba(0,0,0,0)",
                backdropFilter: isScrolled ? "blur(10px)" : "blur(0px)",
            }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 w-full z-50 shadow-md"
        >
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-3 text-2xl font-bold">
                        <Image
                            src="/images/logo.jpg"
                            width={50}
                            height={50}
                            alt="Logo"
                            className="rounded-full"
                            priority
                        />
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((item, idx) => {
                            const link = `/${item.toLowerCase().replace(/\s+/g, "")}`;
                            const isActive =
                                pathname === link || (link === "/home" && pathname === "/");

                            return (
                                <Link
                                    key={idx}
                                    href={link}
                                    className={`font-medium transition-colors pb-1 ${
                                        isActive
                                            ? "text-[var(--optional-color2)] border-b-2 border-[var(--optional-color2)]"
                                            : "text-[var(--optional-color)] hover:text-[var(--optional-color2)]"
                                    }`}
                                >
                                    {item}
                                </Link>
                            );
                        })}
                        <Link
                            href="/booking"
                            className="ml-4 bg-[var(--button-color)] text-black px-5 py-2 rounded-lg font-semibold hover:opacity-90 transition"
                        >
                            Book Now
                        </Link>
                    </div>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="md:hidden text-white focus:outline-none"
                    >
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden bg-black/90 backdrop-blur-md shadow-md"
                    >
                        <div className="flex flex-col px-6 py-4 space-y-4">
                            {navLinks.map((item, idx) => {
                                const link = `/${item.toLowerCase().replace(/\s+/g, "")}`;
                                const isActive =
                                    pathname === link || (link === "/home" && pathname === "/");

                                return (
                                    <Link
                                        key={idx}
                                        href={link}
                                        className={`block text-lg font-medium transition-colors ${
                                            isActive
                                                ? "text-[var(--optional-color2)] border-b border-[var(--optional-color2)] pb-1"
                                                : "text-white hover:text-[var(--optional-color2)]"
                                        }`}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {item}
                                    </Link>
                                );
                            })}
                            <Link
                                href="/booking"
                                className="block text-center bg-[var(--button-color)] text-black px-5 py-2 rounded-lg font-semibold hover:opacity-90 transition"
                                onClick={() => setIsOpen(false)}
                            >
                                Book Now
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;