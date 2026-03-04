import { useFrame } from "@react-three/fiber";
import { useRef } from "react";

export default function MandapModel() {
    const ref = useRef();

    useFrame(() => {
        ref.current.rotation.y += 0.005;
    });

    return (
        <mesh ref={ref} position={[0, -1, 0]}>
            <boxGeometry args={[3, 2, 3]} />
            <meshStandardMaterial color="#ff69b4" />
        </mesh>
    );
}