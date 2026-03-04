export default function Navbar() {
    return (
        <nav className="fixed w-full bg-black/30 backdrop-blur-md p-4 z-50">
            <div className="max-w-7xl mx-auto flex justify-between">
                <h1 className="text-xl font-bold">Royal Wedding 3D</h1>
                <div className="space-x-6">
                    <a href="#packages">Packages</a>
                    <a href="#booking">Booking</a>
                </div>
            </div>
        </nav>
    );
}