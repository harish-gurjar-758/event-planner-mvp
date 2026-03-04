import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export default function Petals() {
    const petals = useRef([]);

    useFrame(() => {
        petals.current.forEach((petal) => {
            petal.position.y -= 0.02;
            if (petal.position.y < -5) petal.position.y = 5;
        });
    });

    return (
        <>
            {[...Array(30)].map((_, i) => (
                <mesh
                    key={i}
                    ref={(el) => (petals.current[i] = el)}
                    position={[
                        Math.random() * 10 - 5,
                        Math.random() * 5,
                        Math.random() * 10 - 5,
                    ]}
                >
                    <sphereGeometry args={[0.1, 8, 8]} />
                    <meshStandardMaterial color="pink" />
                </mesh>
            ))}
        </>
    );
}