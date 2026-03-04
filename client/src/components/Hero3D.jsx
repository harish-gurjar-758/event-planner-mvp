import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import RingModel from "./RingModel";
import { motion } from "framer-motion";

export default function Hero3D() {
    return (
        <section className="h-screen relative">
            <Canvas camera={{ position: [0, 0, 8] }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} />
                <RingModel />
                <OrbitControls enableZoom={false} />
                <Environment preset="sunset" />
            </Canvas>

            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl font-bold text-center"
                >
                    Design Your Dream Wedding in 3D
                </motion.h1>
            </div>
        </section>
    );
}