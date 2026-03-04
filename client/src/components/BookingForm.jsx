import { useState } from "react";

export default function BookingForm() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        date: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Booking Submitted!");
    };

    return (
        <section id="booking" className="py-20 bg-slate-800 text-center">
            <h2 className="text-4xl font-bold mb-8">Book Your Wedding</h2>
            <form
                onSubmit={handleSubmit}
                className="max-w-xl mx-auto flex flex-col gap-4"
            >
                <input
                    className="p-3 rounded text-black"
                    placeholder="Your Name"
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                <input
                    className="p-3 rounded text-black"
                    placeholder="Email"
                    type="email"
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                <input
                    className="p-3 rounded text-black"
                    type="date"
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
                <button className="bg-pink-500 py-3 rounded">
                    Confirm Booking
                </button>
            </form>
        </section>
    );
}