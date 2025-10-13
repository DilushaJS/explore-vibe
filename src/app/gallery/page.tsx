import React from "react";
import { getGalleryImages } from "./gallery-data";
import GalleryClient from "./components/gallery-client";

export default function GalleryPage() {
    const images = getGalleryImages(); // server-side only
    return (
        <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-2">Gallery</h2>
            <p className="text-gray-600">
            Explore moments captured from our travel experiences.
            </p>
        </div>

        <GalleryClient images={images} />
        </section>
    );
}