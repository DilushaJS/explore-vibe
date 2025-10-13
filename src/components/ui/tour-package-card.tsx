"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import CustomButton from "@/components/ui/custom-button";

interface TourPackageCardProps {
  id: number;
  image: string;
  packageName: string;
  description: string;
  passengers: number;
  price: number;
  discountPrice?: number;
  tag?: string;
  tagColor?: string;
}

const TourPackageCard: React.FC<TourPackageCardProps> = ({
  id,
  image,
  packageName,
  description,
  passengers,
  price,
  discountPrice,
  tag,
  tagColor,
}) => {
  const ribbonColor =
    tagColor || (tag?.toLowerCase() === "popular" ? "#ef4444" : "#16a34a");

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
      className="relative w-full max-w-sm bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300"
    >
      {/* Image Section */}
      <div className="relative w-full h-56 overflow-hidden rounded-t-2xl">
        <Image
          src={image}
          alt={packageName}
          fill
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Tag Ribbon */}
        {tag && (
          <div className="absolute top-3 left-0 z-20">
            <div
              className="px-4 py-1 text-xs font-semibold text-white rounded-r-full shadow-md"
              style={{
                backgroundColor: ribbonColor,
                boxShadow: `0 3px 6px ${ribbonColor}55`,
              }}
            >
              {tag.toUpperCase()}
            </div>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          {packageName}
        </h3>
        <p className="text-gray-600 text-sm mb-4">{description}</p>

        {/* Price & Info */}
        <div className="flex justify-between items-center text-sm mb-5">
          <span className="text-gray-500">👥 {passengers} Passengers</span>
          <div className="text-right">
            {discountPrice ? (
              <>
                <p className="text-gray-400 line-through text-sm">
                  ${price.toFixed(2)}
                </p>
                <p className="text-green-600 font-bold text-lg">
                  ${discountPrice.toFixed(2)}
                </p>
              </>
            ) : (
              <p className="text-green-700 font-bold text-lg">
                ${price.toFixed(2)}
              </p>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-between gap-3">
          <CustomButton text="Book Now" href="/booking" variant="primary" />
          <CustomButton text="View Details" href={`/packages/${id}`} variant="outline" />
        </div>
      </div>
    </motion.div>
  );
};

export default TourPackageCard;