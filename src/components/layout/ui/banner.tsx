"use client";

import React from "react";
import Image from "next/image";
import styles from "./banner.module.css";

const Banner: React.FC = () => {
    return (
        <div className="py-16 bg-[var(--primary-bg)]">
        <div className={styles.banner}>
        <div
            className={styles.bannerSlider}
            style={{ "--quantity": 10 } as React.CSSProperties}
        >
            {Array.from({ length: 10 }).map((_, i) => (
            <div
                key={i}
                className={styles.bannerItem}
                style={{ "--position": i + 1 } as React.CSSProperties}
            >
                <Image
                src={`/images/banner/location_${i + 1}.jpg`}
                alt={`location_${i + 1}`}
                width={200}
                height={250}
                />
            </div>
            ))}
        </div>

        <div className={styles.bannerContent}>
            <h1 data-content="EXPLORE VIBE">EXPLORE VIBE</h1>
            <div className={styles.bannerAuthor}>
            <h2>Discover Amazing Places</h2>
            <p>
            <b>Your Ultimate Travel Companion</b>
            </p>
            <p>Explore, book, and create unforgettable journeys across the country.</p>

            </div>
            <div className={styles.bannerModel}></div>
        </div>
        </div>
        </div>
    );
};

export default Banner;