
import { useEffect, useState } from "react";
import logo from "../assets/logo.png";
import "./Navbar.css";

function Navbar({ onAddPatient }) {
    const [showStickyBar, setShowStickyBar] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowStickyBar(window.scrollY > 100);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>
            {/* Normal Navbar */}
            <nav className="navbar">
                <div className="navbar-brand">
                    <img
                        src={logo}
                        alt="DS Logo"
                        className="navbar-logo"
                    />
                    <h1>MediCare Admin</h1>
                </div>

                <button
                    className="navbar-add-btn"
                    onClick={onAddPatient}
                >
                    + Add Patient
                </button>
            </nav>

            {/* Sticky Navbar */}
            {showStickyBar && (
                <div className="sticky-navbar">
                    <button
                        className="navbar-add-btn"
                        onClick={onAddPatient}
                    >
                        + Add Patient
                    </button>
                </div>
            )}
        </>
    );
}

export default Navbar;
