"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface CustomButtonProps {
    text: string;
    href?: string;
    variant?: "primary" | "outline" | "custom";
    bgColor?: string;
    borderColor?: string;
    textColor?: string;
}

const CustomButton: React.FC<CustomButtonProps> = ({
    text,
    href = "#",
    variant = "primary",
    bgColor = "#f59e0b",
    borderColor = "#f59e0b",
    textColor = "#fff",
}) => {
    const baseClasses =
        "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-base font-semibold transition-all duration-300 backdrop-blur-md";

    const variantClasses = {
        primary: "bg-amber-500 text-white hover:bg-amber-600 shadow-md",
        outline:
        // 🧊 Glass transparent effect
        "bg-white/10 text-gray-700 hover:text-gray-900 border border-white/20 hover:bg-white/20 shadow-sm",
        custom: `bg-[${bgColor}] border-2 border-[${borderColor}] text-[${textColor}] hover:opacity-90`,
    };

    const classes = `${baseClasses} ${variantClasses[variant]}`;

    const content = (
        <motion.span
        whileHover={{ x: 3 }}
        transition={{ type: "spring", stiffness: 300 }}
        className="flex items-center gap-2"
        >
        {text}
        <ArrowRight className="w-4 h-4" />
        </motion.span>
    );

    return href ? (
        <Link href={href} className={classes}>
        {content}
        </Link>
    ) : (
        <button className={classes}>{content}</button>
    );
};

export default CustomButton;