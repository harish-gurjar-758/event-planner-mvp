import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export default function RingModel() {
    const mesh = useRef();

    useFrame(() => {
        mesh.current.rotation.y += 0.01;
    });

    return (
        <mesh ref={mesh}>
            <torusGeometry args={[2, 0.5, 16, 100]} />
            <meshStandardMaterial color="gold" />
        </mesh>
    );
}