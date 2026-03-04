import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { MeshStandardMaterial } from "three";

export default function MandapModel() {
    const groupRef = useRef();

    useFrame(() => {
        if (groupRef.current) {
            groupRef.current.rotation.y += 0.002;
        }
    });

    return (
        <group ref={groupRef} position={[0, -1, 0]}>

            {/* ================= PLATFORM ================= */}
            <mesh position={[0, -0.6, 0]}>
                <boxGeometry args={[6, 0.5, 6]} />
                <meshStandardMaterial color="#8B0000" metalness={0.4} roughness={0.3} />
            </mesh>

            {/* ================= MAIN FLOOR ================= */}
            <mesh position={[0, 0, 0]}>
                <boxGeometry args={[4, 0.3, 4]} />
                <meshStandardMaterial color="#B22222" />
            </mesh>

            {/* ================= 4 PILLARS ================= */}
            {[
                [-2, 1, -2],
                [2, 1, -2],
                [-2, 1, 2],
                [2, 1, 2],
            ].map((pos, i) => (
                <mesh key={i} position={pos}>
                    <cylinderGeometry args={[0.25, 0.3, 2.5, 32]} />
                    <meshStandardMaterial
                        color="#FFD700"
                        metalness={0.8}
                        roughness={0.2}
                    />
                </mesh>
            ))}

            {/* ================= ROOF TOP ================= */}
            <mesh position={[0, 2.5, 0]}>
                <boxGeometry args={[4.5, 0.4, 4.5]} />
                <meshStandardMaterial color="#800000" />
            </mesh>

            {/* ================= DECORATIVE DOME ================= */}
            <mesh position={[0, 3.2, 0]}>
                <sphereGeometry args={[1.2, 32, 32]} />
                <meshStandardMaterial
                    color="#FFD700"
                    metalness={1}
                    roughness={0.1}
                />
            </mesh>

            {/* ================= FLOWER GARLANDS ================= */}
            {[[-1.5, 2.3, 0], [1.5, 2.3, 0]].map((pos, i) => (
                <mesh key={"garland" + i} position={pos}>
                    <torusGeometry args={[1.2, 0.1, 16, 100]} />
                    <meshStandardMaterial color="#FF69B4" />
                </mesh>
            ))}

            {/* ================= CENTER SEAT ================= */}
            <mesh position={[0, 0.5, 0]}>
                <boxGeometry args={[1.5, 0.6, 1]} />
                <meshStandardMaterial color="#FFD700" />
            </mesh>
        </group>
    );
}