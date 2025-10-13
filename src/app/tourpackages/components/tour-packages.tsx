"use client";

import React, { useState } from "react";
import TourPackageCard from "@/components/ui/tour-package-card";
import { Button } from "@material-tailwind/react";

interface PackageData {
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

const TourPackages: React.FC = () => {
  const packages: PackageData[] = [
    {
      id: 1,
      image: "/images/packages/package1.jpg",
      packageName: "Tropical Island Escape",
      description:
        "Relax on pristine beaches and enjoy crystal-clear waters with our tropical island getaway.",
      passengers: 6,
      price: 299.99,
      discountPrice: 249.99,
      tag: "New",
    },
    {
      id: 2,
      image: "/images/packages/package2.jpg",
      packageName: "Mountain Adventure",
      description:
        "Experience thrilling hikes and breathtaking views on our guided mountain adventure package.",
      passengers: 8,
      price: 249.5,
      tag: "Popular",
    },
    {
      id: 3,
      image: "/images/packages/package3.jpg",
      packageName: "City Lights Getaway",
      description:
        "Explore the city’s nightlife, cuisine, and iconic landmarks with our exclusive urban tour.",
      passengers: 10,
      price: 199.0,
      discountPrice: 169.0,
      tag: "Hot Deal",
    },
    {
      id: 4,
      image: "/images/packages/package4.jpg",
      packageName: "Desert Safari Expedition",
      description:
        "Ride through golden dunes, witness stunning sunsets, and enjoy authentic desert experiences.",
      passengers: 5,
      price: 275.75,
    },
    {
      id: 5,
      image: "/images/packages/package5.jpg",
      packageName: "Historical Heritage Tour",
      description:
        "Travel back in time with guided tours through ancient sites and cultural landmarks.",
      passengers: 12,
      price: 189.99,
      tag: "Cultural",
      tagColor: "#8B5CF6", // Purple
    },
    {
      id: 6,
      image: "/images/packages/package6.jpg",
      packageName: "Rainforest Discovery",
      description:
        "Immerse yourself in lush greenery, exotic wildlife, and nature’s wonders on this eco-tour.",
      passengers: 7,
      price: 229.99,
      discountPrice: 199.99,
      tag: "Eco",
      tagColor: "#22C55E", // Emerald
    },
    {
      id: 7,
      image: "/images/packages/package7.jpg",
      packageName: "Arctic Expedition",
      description:
        "Embark on an unforgettable journey through icy landscapes and witness the northern lights.",
      passengers: 4,
      price: 499.99,
      tag: "Exclusive",
      tagColor: "#0ea5e9", // Sky Blue
    },
    {
      id: 8,
      image: "/images/packages/package8.jpg",
      packageName: "Safari Adventure",
      description:
        "Witness the majestic wildlife up close on a thrilling African safari expedition.",
      passengers: 6,
      price: 399.99,
      tag: "Popular",
    },
  ];

  // ✅ Show 6 items per page
  const itemsPerPage = 6;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(packages.length / itemsPerPage);

  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentPackages = packages.slice(indexOfFirst, indexOfLast);

  const nextPage = () =>
    setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev));
  const prevPage = () =>
    setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev));

  return (
    <section className="py-16 px-4 bg-gray-50">
      {/* Header */}
      <div className="max-w-7xl mx-auto text-center mb-10">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Popular Tour Packages
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Discover our best-selling and most loved tours — handpicked for
          travelers who crave adventure, culture, and unforgettable moments.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {currentPackages.map((pkg) => (
          <TourPackageCard key={pkg.id} {...pkg} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-4 mt-12">
        {/* @ts-expect-error Material Tailwind mismatch */}
        <Button
          onClick={prevPage}
          disabled={currentPage === 1}
          variant="outlined"
          color="gray"
          className="rounded-full border-gray-400 text-gray-700 hover:bg-gray-200 transition-all"
        >
          Prev
        </Button>
        <span className="text-gray-700 font-medium">
          Page {currentPage} of {totalPages}
        </span>
        {/* @ts-expect-error Material Tailwind mismatch */}
        <Button
          onClick={nextPage}
          disabled={currentPage === totalPages}
          variant="outlined"
          color="gray"
          className="rounded-full border-gray-400 text-gray-700 hover:bg-gray-200 transition-all"
        >
          Next
        </Button>
      </div>
    </section>
  );
};

export default TourPackages;