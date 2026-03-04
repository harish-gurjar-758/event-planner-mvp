import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import { useContext } from "react";

import Navbar from "../components/Navbar";
import Petals from "../components/Petals";
import Mandap3D from "../components/Mandap3D";
import ThemeSwitcher from "../components/ThemeSwitcher";
import BudgetCalculator from "../components/BudgetCalculator";
import Packages from "../components/Packages";
import BookingForm from "../components/BookingForm";
import Footer from "../components/Footer";
import { ThemeContext } from "../context/ThemeContext"; // ✅ FIXED IMPORT
import MandapModel from "../components/MandapModel";

export default function Home() {
    const { theme, themes } = useContext(ThemeContext);

    return (
        <div
            className={`bg-gradient-to-b ${themes?.[theme] || "from-red-900 to-yellow-700"
                } min-h-screen`}
        >
            {/* ================= NAVBAR ================= */}
            <Navbar />

            {/* ================= HERO SECTION ================= */}
            <section className="relative h-screen">
                <Canvas camera={{ position: [0, 0, 8] }}>
                    <ambientLight intensity={0.6} />
                    <directionalLight position={[5, 5, 5]} />
                    <Petals />
                    <OrbitControls enableZoom={false} />
                    <Environment preset="sunset" />
                </Canvas>

                {/* Overlay Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                    <motion.h1
                        initial={{ opacity: 0, y: -40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="text-5xl md:text-6xl font-bold text-yellow-400"
                    >
                        Design Your Dream Indian Wedding in 3D
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="mt-6 text-lg max-w-2xl"
                    >
                        Experience Royal Mandap Designs, Cultural Themes,
                        and Luxury Wedding Planning like never before.
                    </motion.p>
                </div>
            </section>

            {/* ================= THEME SWITCHER ================= */}
            <ThemeSwitcher />

            {/* ================= 3D MANDAP SECTION ================= */}
            <section className="py-20 bg-gradient-to-b from-black to-red-900 h-screen">
                <h2 className="text-center text-4xl font-bold text-yellow-400 mb-12">
                    Royal Mandap Experience
                </h2>

                <Canvas camera={{ position: [0, 3, 8] }}>
                    <ambientLight intensity={0.6} />
                    <directionalLight position={[5, 5, 5]} />
                    <OrbitControls />
                    <Environment preset="sunset" />
                    <MandapModel />  {/* ✅ NOW SAFE */}
                </Canvas>
            </section>

            {/* ================= BUDGET CALCULATOR ================= */}
            <BudgetCalculator />

            {/* ================= PACKAGES ================= */}
            <Packages />

            {/* ================= BOOKING FORM ================= */}
            <BookingForm />

            {/* ================= FOOTER ================= */}
            <Footer />
        </div>
    );
}