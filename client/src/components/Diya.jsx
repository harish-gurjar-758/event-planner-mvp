export default function Diya({ position }) {
    return (
        <mesh position={position}>
            <cylinderGeometry args={[0.5, 0.6, 0.3, 32]} />
            <meshStandardMaterial color="#ff9933" emissive="#ffcc00" />
        </mesh>
    );
}