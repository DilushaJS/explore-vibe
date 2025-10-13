"use client";

import React from "react";
import Image from "next/image";

type Testimonial = {
    name: string;
    role: string;
    message: string;
    avatar: string;
};

const testimonials: Testimonial[] = [
    {
        name: "Alex J.",
        role: "Traveler",
        message:
            "Booking with Explore Vibe made my trip seamless and unforgettable! Highly recommended.",
        avatar: "/images/testimonials/avatar1.jpg",
    },
    {
        name: "Sophia L.",
        role: "Tourist",
        message:
            "Amazing service and easy booking process. The tours were perfectly organized!",
        avatar: "/images/testimonials/avatar2.jpg",
    },
    {
        name: "Michael B.",
        role: "Adventurer",
        message:
            "I discovered places I never knew existed. Explore Vibe is my go-to travel partner.",
        avatar: "/images/testimonials/avatar3.jpg",
    },
];

const Testimonials: React.FC = () => {
    return (
        <section className="py-20 bg-[var(--primary-bg)]">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl font-bold text-center mb-12 text-[var(--primary-color)]">What Our Travelers Say</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, idx) => (
                        <div
                            key={idx}
                            className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center text-center"
                        >
                            <Image
                                src={testimonial.avatar}
                                alt={testimonial.name}
                                width={80}
                                height={80}
                                className="rounded-full mb-4"
                            />
                            <p className="text-gray-700 mb-4">&quot;{testimonial.message}&quot;</p>
                            <h3 className="font-semibold text-lg text-[var(--optional-color2)]">{testimonial.name}</h3>
                            <span className="text-sm text-gray-500">{testimonial.role}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;