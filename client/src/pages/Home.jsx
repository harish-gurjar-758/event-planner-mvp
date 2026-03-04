import Navbar from "../components/Navbar";
import Hero3D from "../components/Hero3D";
import Packages from "../components/Packages";
import BookingForm from "../components/BookingForm";
import Footer from "../components/Footer";

export default function Home() {
    return (
        <>
            <Navbar />
            <Hero3D />
            <Packages />
            <BookingForm />
            <Footer />
        </>
    );
}