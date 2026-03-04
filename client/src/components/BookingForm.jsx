import { useState } from "react";
import AvailabilityCalendar from "./AvailabilityCalendar";

export default function BookingForm() {
    const [form, setForm] = useState({
        name: "",
        email: "",
    });

    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");

    const [bookings, setBookings] = useState([
        { date: "2026-03-10", time: "18:00" },
        { date: "2026-03-12", time: "14:00" },
    ]);

    const handleBooking = (e) => {
        e.preventDefault();

        if (!selectedDate || !selectedTime) {
            alert("Please select date & time slot");
            return;
        }

        const alreadyBooked = bookings.some(
            (b) => b.date === selectedDate && b.time === selectedTime
        );

        if (alreadyBooked) {
            alert("This slot is already booked!");
            return;
        }

        setBookings([
            ...bookings,
            { date: selectedDate, time: selectedTime },
        ]);

        alert("Booking Confirmed 🎉");

        setSelectedDate("");
        setSelectedTime("");
    };

    return (
        <section
            id="booking"
            className="py-24 bg-gradient-to-b from-black via-red-950 to-black text-white"
        >
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6">

                {/* LEFT - FORM */}
                <div>
                    <h2 className="text-4xl font-bold text-yellow-400 mb-8">
                        Book Your Wedding
                    </h2>

                    <form
                        onSubmit={handleBooking}
                        className="flex flex-col gap-4"
                    >
                        <input
                            className="p-3 rounded text-black"
                            placeholder="Your Name"
                            required
                            onChange={(e) =>
                                setForm({ ...form, name: e.target.value })
                            }
                        />

                        <input
                            className="p-3 rounded text-black"
                            placeholder="Email"
                            type="email"
                            required
                            onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            }
                        />

                        <button className="bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-all">
                            Confirm Booking
                        </button>
                    </form>

                    {selectedDate && selectedTime && (
                        <div className="mt-6 p-4 bg-green-700 rounded-xl">
                            Selected:
                            <br />
                            📅 {selectedDate}
                            <br />
                            🕒 {selectedTime}
                        </div>
                    )}
                </div>

                {/* RIGHT - AVAILABILITY */}
                <AvailabilityCalendar
                    bookings={bookings}
                    onSelect={(date, time) => {
                        setSelectedDate(date);
                        setSelectedTime(time);
                    }}
                />
            </div>
        </section>
    );
}