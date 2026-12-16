import "./DashboardTabs.css";

function DashboardTabs({ activeTab, setActiveTab }) {
    return (
        <div className="dashboard-tabs">

            <button
                className={activeTab === "dashboard" ? "tab active" : "tab"}
                onClick={() => setActiveTab("dashboard")}
            >
                <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <rect x="3" y="3" width="8" height="8" rx="1" />
                    <rect x="13" y="3" width="8" height="5" rx="1" />
                    <rect x="13" y="10" width="8" height="11" rx="1" />
                    <rect x="3" y="13" width="8" height="8" rx="1" />
                </svg>

                <span>Dashboard</span>
            </button>

            <button
                className={activeTab === "patients" ? "tab active" : "tab"}
                onClick={() => setActiveTab("patients")}
            >
                <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="10" cy="7" r="4" />
                    <path d="M20 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>

                <span>Patients</span>
            </button>

        </div>
    );
}

export default DashboardTabs;