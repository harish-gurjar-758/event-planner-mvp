export default function Packages() {
    return (
        <section id="packages" className="py-20 bg-slate-900 text-center">
            <h2 className="text-4xl font-bold mb-10">Our Packages</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {["Silver", "Gold", "Platinum"].map((pkg, index) => (
                    <div key={index} className="bg-slate-800 p-8 rounded-xl shadow-lg">
                        <h3 className="text-2xl font-bold mb-4">{pkg}</h3>
                        <p>Luxury Decoration</p>
                        <p>Catering</p>
                        <p>Photography</p>
                        <button className="mt-6 bg-pink-500 px-6 py-2 rounded">
                            Choose Plan
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}