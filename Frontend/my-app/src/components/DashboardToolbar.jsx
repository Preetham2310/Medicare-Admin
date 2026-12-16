
import { useState } from "react";
import "./DashboardToolbar.css";

function DashboardToolbar({ searchQuery, setSearchQuery, onSearch, onAddPatient }) {
    const [error, setError] = useState("");

    const handleSearch = () => {
        if (!searchQuery.trim()) {
            setError("Please type a patient's details to search.");
            return;
        }

        setError("");
        onSearch(searchQuery.trim());
    };

    return (
        <div className="dashboard-toolbar">

            <div className="patient-records-header">
                <h2>Patient Records</h2>

                <button
                    className="add-patient-btn"
                    onClick={onAddPatient}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24"
                        fill="none" stroke="currentColor" strokeWidth="2"
                        strokeLinecap="round">
                        <path d="M12 5v14" />
                        <path d="M5 12h14" />
                    </svg>
                    Add Patient
                </button>
            </div>

            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search patients by name..."
                    value={searchQuery}
                    onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setError("");
                    }}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") handleSearch();
                    }}
                />

                <button
                    type="button"
                    className="search-icon-btn"
                    onClick={handleSearch}
                    aria-label="Search patients"
                >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.35-4.35" />
                    </svg>
                </button>
            </div>

            {error && (
                <p className="search-error">{error}</p>
            )}

        </div>
    );
}

export default DashboardToolbar;
