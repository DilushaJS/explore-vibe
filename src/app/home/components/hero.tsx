"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function HeroSection() {
    const [videoLoaded, setVideoLoaded] = useState(true);

    useEffect(() => {
        const video = document.querySelector(".bg-video") as HTMLVideoElement | null;
        if (video) {
            video.play().catch(() => setVideoLoaded(false));
        }
        }, []);

    return (
        <main className="relative flex items-center justify-center h-screen overflow-hidden text-white font-[var(--font-roboto)]">
        {/* Background Video */}
        {videoLoaded ? (
            <video
            className="absolute top-0 left-0 w-full h-full object-cover bg-video -z-10"
            autoPlay
            loop
            muted
            playsInline
            poster="/images/bg-image.jpg"
            >
            <source src="/videos/bg-video.mp4" type="video/mp4" />
            </video>
        ) : (
            <div
            className="absolute top-0 left-0 w-full h-full bg-cover bg-center -z-10"
            style={{ backgroundImage: "url('/images/bg-image.jpg')" }}
            ></div>
        )}

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40 -z-5"></div>

        {/* Hero Content */}
        <section className="text-center z-10 px-4">
            <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="font-[Sedgwick_Ave_Display] text-6xl sm:text-8xl"
            >
            EXPLO<span className="text-[var(--optional-color2)]">RE</span>{" "}
            V<span className="text-[var(--optional-color2)]">IBE</span>
            </motion.h1>

            <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
            className="font-[Alkatra] text-lg sm:text-2xl mt-6"
            >
            {"Explore hidden gems, breathtaking destinations, and unforgettable experiences — all in one place."}
            </motion.p>


            <motion.div
            whileHover={{ scale: 1.05 }}
            className="mt-8 inline-block bg-[var(--button-color)] text-white font-[Alkatra] px-8 py-3 rounded-full text-lg cursor-pointer transition-all duration-300 hover:bg-[var(--optional-color2)]"
            >
            Starting from just <strong>$199</strong>
            </motion.div>
        </section>
        </main>
    );
}
