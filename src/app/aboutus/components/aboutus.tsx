"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle } from "lucide-react";

interface FeatureItemProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

const FeatureItem: React.FC<FeatureItemProps> = ({ title, description, icon }) => (
  <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition">
    <div className="text-amber-500">{icon || <CheckCircle size={24} />}</div>
    <div>
      <h4 className="text-lg font-semibold text-gray-800">{title}</h4>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  </div>
);

const AboutUsSection: React.FC = () => {
  const features = [
    {
      title: "Expert Travel Guides",
      description: "Our guides are certified and provide insightful experiences at every destination.",
    },
    {
      title: "Tailor-Made Trips",
      description: "We customize trips to your preferences, ensuring a memorable adventure every time.",
    },
    {
      title: "24/7 Customer Support",
      description: "Always available to assist you before, during, and after your journey.",
    },
    {
      title: "Sustainable Travel",
      description: "Committed to eco-friendly travel experiences that protect nature and culture.",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 text-center md:text-left">
        {/* Header */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          About Explore Vibe
        </h2>
        <p className="text-gray-600 max-w-2xl mb-10 mx-auto md:mx-0">
          Explore Vibe is your ultimate travel companion. We design unforgettable journeys that let you explore the world with comfort, style, and peace of mind.
        </p>

        {/* Layout */}
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Features */}
          <div className="grid grid-cols-1 gap-4">
            {features.map((feature, idx) => (
              <FeatureItem
                key={idx}
                title={feature.title}
                description={feature.description}
              />
            ))}
          </div>

          {/* Image */}
          <div className="relative w-full h-80 md:h-[400px] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/images/about-us.jpg" // replace with your image
              alt="About Explore Vibe"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;