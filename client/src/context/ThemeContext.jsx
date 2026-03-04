import { createContext, useState } from "react";

export const ThemeContext = createContext();

export default function ThemeProvider({ children }) {
    const [theme, setTheme] = useState("red");

    const themes = {
        red: "from-red-900 to-yellow-700",
        gold: "from-yellow-700 to-amber-500",
        maroon: "from-rose-900 to-red-700",
        ivory: "from-stone-200 to-yellow-200 text-black",
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, themes }}>
            {children}
        </ThemeContext.Provider>
    );
}