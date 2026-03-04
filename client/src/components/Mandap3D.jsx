import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef } from "react";

function Mandap() {
    const ref = useRef();

    useFrame(() => {
        ref.current.rotation.y += 0.002;
    });

    return (
        <group ref={ref}>
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[4, 2, 4]} />
                <meshStandardMaterial color="#800000" />
            </mesh>

            {/* Pillars */}
            {[[-2, 1, -2], [2, 1, -2], [-2, 1, 2], [2, 1, 2]].map((pos, i) => (
                <mesh key={i} position={pos}>
                    <cylinderGeometry args={[0.2, 0.2, 2, 32]} />
                    <meshStandardMaterial color="gold" />
                </mesh>
            ))}
        </group>
    );
}

export default function Mandap3D() {
    return (
        <section className="h-screen">
            <Canvas camera={{ position: [0, 3, 8] }}>
                <ambientLight intensity={0.6} />
                <pointLight position={[5, 5, 5]} />
                <Mandap />
                <OrbitControls />
            </Canvas>
        </section>
    );
}