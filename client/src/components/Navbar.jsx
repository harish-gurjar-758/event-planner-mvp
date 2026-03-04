import { useRef, useState, useEffect } from "react";
import shehnai from "../assets/shehnai.mp3";

export default function Navbar() {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);

    useEffect(() => {
        // Correct way (NO curly braces)
        audioRef.current = new Audio(shehnai);
        audioRef.current.loop = true;
        audioRef.current.volume = 0.4; // soft background volume

        return () => {
            // Cleanup on unmount
            audioRef.current.pause();
            audioRef.current = null;
        };
    }, []);

    const toggleMusic = async () => {
        if (!audioRef.current) return;

        try {
            if (isPlaying) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                await audioRef.current.play(); // await fixes browser promise issue
                setIsPlaying(true);
            }
        } catch (err) {
            console.log("Playback failed:", err);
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