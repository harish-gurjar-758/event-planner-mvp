import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const packages = [
    {
        name: "Silver",
        price: "₹4,99,999",
        features: [
            "Traditional Mandap Setup",
            "Basic Floral Decoration",
            "Standard Catering (500 Guests)",
            "Photography Team",
        ],
    },
    {
        name: "Gold",
        price: "₹9,99,999",
        popular: true,
        features: [
            "Royal Mandap with LED Decor",
            "Premium Floral & Lighting",
            "Luxury Catering (1000 Guests)",
            "Cinematic Photography & Drone",
            "Bridal Entry Effects",
        ],
    },
    {
        name: "Platinum",
        price: "₹19,99,999",
        features: [
            "Palace Theme Wedding Setup",
            "Imported Flowers & Crystal Decor",
            "Unlimited Guest Catering",
            "Celebrity Photographer",
            "Live Entertainment & Fireworks",
            "Luxury Wedding Planning Team",
        ],
    },
];

export default function Packages() {
    return (
        <section
            id="packages"
            className="py-24 bg-gradient-to-b from-black via-red-950 to-black text-white"
        >
            {/* Heading */}
            <div className="text-center mb-16">
                <h2 className="text-5xl font-bold text-yellow-400">
                    Royal Wedding Packages
                </h2>
                <p className="mt-4 text-gray-400 max-w-xl mx-auto">
                    Choose a luxurious experience crafted with Indian tradition and
                    modern elegance.
                </p>
            </div>

            {/* Cards */}
            <div className="grid md:grid-cols-3 gap-10 max-w-7xl mx-auto px-6">
                {packages.map((pkg, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        whileHover={{ scale: 1.05 }}
                        className={`relative rounded-2xl p-[2px] bg-gradient-to-br ${pkg.popular
                            ? "from-yellow-400 via-pink-500 to-red-600"
                            : "from-gray-700 to-gray-900"
                            }`}
                    >
                        <div className="bg-slate-900 rounded-2xl p-8 h-full flex flex-col">
                            {/* Popular Badge */}
                            {pkg.popular && (
                                <span className="absolute top-4 right-4 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">
                                    Most Popular
                                </span>
                            )}

                            {/* Title */}
                            <h3 className="text-3xl font-bold text-yellow-300 mb-2">
                                {pkg.name}
                            </h3>

                            {/* Price */}
                            <p className="text-2xl font-semibold mb-6">{pkg.price}</p>

                            {/* Features */}
                            <ul className="space-y-3 flex-1">
                                {pkg.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2">
                                        <CheckCircle size={18} className="text-pink-400" />
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            {/* Button */}
                            <button
                                className={`mt-8 py-3 rounded-lg font-semibold transition-all duration-300 ${pkg.popular
                                    ? "bg-yellow-400 text-black hover:bg-yellow-300"
                                    : "bg-pink-600 hover:bg-pink-500"
                                    }`}
                            >
                                Choose Plan
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}