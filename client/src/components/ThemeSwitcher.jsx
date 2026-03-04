import { useContext } from "react";
import { motion } from "framer-motion";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeSwitcher() {
    const { theme, setTheme } = useContext(ThemeContext);

    const themes = [
        { id: "red", label: "Royal Red", color: "bg-red-800" },
        { id: "gold", label: "Golden Palace", color: "bg-yellow-600" },
        { id: "maroon", label: "Maharaja Maroon", color: "bg-rose-900" },
        { id: "ivory", label: "Ivory Classic", color: "bg-stone-300" },
    ];

    return (
        <section className="py-16 bg-black text-center">
            <h2 className="text-4xl font-bold text-yellow-400 mb-10">
                Choose Your Wedding Theme
            </h2>

            <div className="flex flex-wrap justify-center gap-6">
                {themes.map((item) => (
                    <motion.button
                        key={item.id}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setTheme(item.id)}
                        className={`
              ${item.color}
              px-6 py-3 rounded-full font-semibold
              shadow-lg transition
              ${theme === item.id
                                ? "ring-4 ring-yellow-400 scale-110"
                                : "opacity-80"
                            }
            `}
                    >
                        {item.label}
                    </motion.button>
                ))}
            </div>
        </section>
    );
}