import { useState } from "react";

const timeSlots = ["10:00", "14:00", "18:00"];

export default function AvailabilityCalendar({ bookings, onSelect }) {
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");

    const isBooked = (date, time) => {
        return bookings.some(
            (b) => b.date === date && b.time === time
        );
    };

    return (
        <div className="bg-slate-900 p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold text-yellow-400 mb-6">
                Check Availability
            </h3>

            <input
                type="date"
                className="p-3 rounded text-black w-full mb-6"
                value={selectedDate}
                onChange={(e) => {
                    setSelectedDate(e.target.value);
                    setSelectedTime("");
                }}
            />

            {selectedDate && (
                <div className="grid grid-cols-3 gap-4">
                    {timeSlots.map((time) => {
                        const booked = isBooked(selectedDate, time);
                        const isSelected = selectedTime === time;

                        return (
                            <div
                                key={time}
                                onClick={() => {
                                    if (!booked) {
                                        setSelectedTime(time);
                                        onSelect(selectedDate, time);
                                    }
                                }}
                                className={`p-4 text-center rounded-xl cursor-pointer font-semibold transition-all duration-300
                  ${booked
                                        ? "bg-red-600 cursor-not-allowed"
                                        : isSelected
                                            ? "bg-yellow-400 text-black"
                                            : "bg-green-600 hover:scale-105"
                                    }`}
                            >
                                {time}
                                <p className="text-sm mt-1">
                                    {booked ? "Booked" : "Available"}
                                </p>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}