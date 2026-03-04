import { useRef, useState, useEffect } from "react";

export default function Navbar() {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        // Create audio only once
        audioRef.current = new Audio("/shehnai.mp3");
        audioRef.current.loop = true; // Loop music
    }, []);

    const toggleMusic = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play();
            setIsPlaying(true);
        }
    };

    return (
        <nav className="fixed w-full bg-black/40 backdrop-blur-md p-4 z-50">
            <div className="max-w-7xl mx-auto flex justify-between items-center">

                {/* Logo */}
                <h1 className="text-xl font-bold text-yellow-400">
                    Royal Wedding 3D
                </h1>

                {/* Links */}
                <div className="space-x-6 hidden md:flex">
                    <a href="#packages" className="hover:text-yellow-400">
                        Packages
                    </a>
                    <a href="#booking" className="hover:text-yellow-400">
                        Booking
                    </a>
                </div>

                {/* Music Button */}
                <button
                    onClick={toggleMusic}
                    className="bg-yellow-500 text-black px-4 py-2 rounded-full font-semibold hover:scale-105 transition"
                >
                    {isPlaying ? "🔇 Stop Music" : "🎵 Play Shehnai"}
                </button>
            </div>
        </nav>
    );
}