import { useState } from "react";

export default function BudgetCalculator() {
    const [guests, setGuests] = useState(100);
    const [level, setLevel] = useState(1);

    const cost = guests * level * 1000;

    return (
        <section className="py-20 text-center bg-black">
            <h2 className="text-4xl font-bold mb-6">Budget Calculator</h2>

            <input
                type="range"
                min="50"
                max="1000"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
            />

            <select
                onChange={(e) => setLevel(e.target.value)}
                className="text-black p-2 ml-4"
            >
                <option value="1">Standard</option>
                <option value="2">Luxury</option>
                <option value="3">Royal</option>
            </select>

            <h3 className="mt-6 text-2xl">
                Estimated Budget: ₹ {cost.toLocaleString()}
            </h3>
        </section>
    );
}