import Image from "next/image";
import { notFound } from "next/navigation";

const packages = [
  {
    id: 1,
    image: "/images/packages/package1.jpg",
    packageName: "Tropical Island Escape",
    description: "Relax on pristine beaches and enjoy crystal-clear waters.",
    passengers: 6,
    price: 299.99,
    discountPrice: 249.99,
    tag: "New",
  },
  {
    id: 2,
    image: "/images/packages/package2.jpg",
    packageName: "Mountain Adventure",
    description: "Experience thrilling hikes and breathtaking views.",
    passengers: 8,
    price: 249.5,
    tag: "Popular",
  },
];

interface PackagePageProps {
  params: { id: string };
}

const PackagePage = ({ params }: PackagePageProps) => {
  const pkg = packages.find((p) => p.id === Number(params.id));
  if (!pkg) return notFound();

  return (
    <section className="max-w-4xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-4">{pkg.packageName}</h1>
      <div className="relative w-full h-80 mb-6">
        <Image
          src={pkg.image}
          alt={pkg.packageName}
          fill
          className="object-cover rounded-2xl"
        />
      </div>
      <p className="text-gray-700 mb-4">{pkg.description}</p>
      <div className="flex justify-between items-center text-gray-600 mb-6">
        <span>👥 {pkg.passengers} Passengers</span>
        <div className="text-right">
          {pkg.discountPrice ? (
            <>
              <p className="line-through text-gray-400">${pkg.price.toFixed(2)}</p>
              <p className="text-green-600 font-bold">${pkg.discountPrice.toFixed(2)}</p>
            </>
          ) : (
            <p className="text-green-700 font-bold">${pkg.price.toFixed(2)}</p>
          )}
        </div>
      </div>
      <button className="px-6 py-3 bg-amber-500 text-white rounded-full hover:bg-amber-600 transition">
        Book Now
      </button>
    </section>
  );
};

export default PackagePage;