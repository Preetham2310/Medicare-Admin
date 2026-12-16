
import { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import DashboardSummary from "./components/Dashboard";
import DashboardTabs from "./components/DashboardTabs";
import PatientsPage from "./components/PatientsPage";
import AddPatient from "./components/AddPatient";

import "./App.css";
const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

function App() {
    const [activeTab, setActiveTab] = useState("dashboard");

    // Patient records fetched from Django
    const [patients, setPatients] = useState([]);

    // Loading and error states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Selected patient for editing
    const [editingPatient, setEditingPatient] = useState(null);

    // Selected patient for deletion
    const [deletingPatient, setDeletingPatient] = useState(null);

    // Toast notification
    const [toast, setToast] = useState("");

    // Automatically hide toast after 3 seconds
    useEffect(() => {
        if (!toast) return;

        const timer = setTimeout(() => {
            setToast("");
        }, 3000);

        return () => clearTimeout(timer);
    }, [toast]);

    // Fetch patients from Django API when app loads
    useEffect(() => {
        const fetchPatients = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(`${API_BASE_URL}/api/patients/`
                    
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch patient records.");
                }

                const data = await response.json();

                // Convert Django field names to React field names
                const formattedPatients = data.map(patient => ({
                    ...patient,
                    admissionDate: patient.admission_date
                }));

                setPatients(formattedPatients);

            } catch (error) {
                console.error("API Error:", error);
                setError(
                    "Unable to load patients. Please check the backend server."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchPatients();
    }, []);

    // Add new patient

    const handleAddPatient = async (patientData) => {
        try {
            const response = await fetch(
                `${API_BASE_URL}/api/patients/`,
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: patientData.name,
                    age: patientData.age,
                    gender: patientData.gender,
                    ward: patientData.ward,
                    department: patientData.department,
                    doctor: patientData.doctor,
                    admission_date: patientData.admissionDate,
                    status: patientData.status,
                }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                Object.values(data).flat().join(" ")
                || "Failed to add patient."
            );
        }

        // Convert Django response field to React field
        const newPatient = {
            ...data,
            admissionDate: data.admission_date,
        };

        // Update React state after successful database save
        setPatients(prevPatients => [
            ...prevPatients,
            newPatient
        ]);

        setActiveTab("patients");
        setToast("Patient added successfully!");

    } catch (error) {
        console.error("Add Patient Error:", error);
        setToast(error.message || "Unable to add patient.");
    }
  }; 

    // Open edit modal
    const handleEditPatient = (patient) => {
        setEditingPatient(patient);
    };

    // Update existing patient
    
    const handleUpdatePatient = async (updatedPatient) => {
      try {
          const response = await fetch(`${API_BASE_URL}/api/patients/${updatedPatient.id}/`
              ,
              {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: updatedPatient.name,
                    age: updatedPatient.age,
                    gender: updatedPatient.gender,
                    ward: updatedPatient.ward,
                    department: updatedPatient.department,
                    doctor: updatedPatient.doctor,
                    admission_date: updatedPatient.admissionDate,
                    status: updatedPatient.status,
                }),
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                Object.values(data).flat().join(" ")
                || "Failed to update patient."
            );
        }

        // Convert Django field name to React field name
        const formattedPatient = {
            ...data,
            admissionDate: data.admission_date,
        };

        // Update React state after successful database update
        setPatients(prevPatients =>
            prevPatients.map(patient =>
                patient.id === formattedPatient.id
                    ? formattedPatient
                    : patient
            )
        );

        setEditingPatient(null);
        setToast("Patient details updated successfully!");

    } catch (error) {
        console.error("Update Patient Error:", error);
        setToast(error.message || "Unable to update patient.");
    }
};

    // Open delete confirmation
    const handleDeletePatient = (patient) => {
        setDeletingPatient(patient);
    };

    // Confirm deletion

const confirmDeletePatient = async () => {
    if (!deletingPatient) return;

    try {
        const response = await fetch(
            `${API_BASE_URL}/api/patients/${deletingPatient.id}/`,
            {
                method: "DELETE",
            }
        );

        if (!response.ok) {
            throw new Error("Failed to delete patient.");
        }

        // Update React state only after successful deletion
        setPatients(prevPatients =>
            prevPatients.filter(
                patient => patient.id !== deletingPatient.id
            )
        );

        setToast("Patient deleted successfully!");
        setDeletingPatient(null);

    } catch (error) {
        console.error("Delete Patient Error:", error);
        setToast(error.message || "Unable to delete patient.");
    }
};

    return (
        <div>
            <Navbar
                onAddPatient={() => setActiveTab("add-patient")}
            />

            <main className="dashboard-container">

                <DashboardTabs
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                />

                {/* Loading and Error Messages */}
                {loading && (
                    <p>Loading patient records...</p>
                )}

                {error && (
                    <p className="form-error">{error}</p>
                )}

                {/* Dashboard Page */}
                {!loading && !error && activeTab === "dashboard" && (
                    <>
                        <h1>Patient Management</h1>

                        <p>
                            Manage hospital admissions and patient records.
                        </p>

                        <DashboardSummary patients={patients} />

                        <button
                            onClick={() => setActiveTab("add-patient")}
                        >
                            + Add Patient
                        </button>

                        <div className="patient-search-link">
                            <div>
                                <h3>Search Patient Details</h3>

                                <p>
                                    Search patients by name, doctor,
                                    department or ward.
                                </p>
                            </div>

                            <button
                                onClick={() => setActiveTab("patients")}
                            >
                                Search Patients →
                            </button>
                        </div>
                    </>
                )}

                {/* Patients Page */}
                {!loading && !error && activeTab === "patients" && (
                    <PatientsPage
                        patients={patients}
                        onEditPatient={handleEditPatient}
                        onDeletePatient={handleDeletePatient}
                    />
                )}

                {/* Add Patient Page */}
                {!loading && !error && activeTab === "add-patient" && (
                    <AddPatient
                        onSave={handleAddPatient}
                        onCancel={() => setActiveTab("dashboard")}
                    />
                )}

            </main>

            {/* Edit Patient Modal */}
            {editingPatient && (
                <AddPatient
                    key={editingPatient.id}
                    initialData={editingPatient}
                    onSave={handleUpdatePatient}
                    onCancel={() => setEditingPatient(null)}
                />
            )}

            {/* Delete Confirmation Modal */}
            {deletingPatient && (
                <div className="delete-modal-overlay">
                    <div className="delete-modal">

                        <h2>Delete Patient?</h2>

                        <p>
                            Are you sure you want to delete
                            <strong> {deletingPatient.name}</strong>?
                            This action cannot be undone.
                        </p>

                        <div className="delete-modal-actions">

                            <button
                                className="delete-cancel-btn"
                                onClick={() => setDeletingPatient(null)}
                            >
                                Cancel
                            </button>

                            <button
                                className="delete-confirm-btn"
                                onClick={confirmDeletePatient}
                            >
                                Yes, Delete
                            </button>

                        </div>
                    </div>
                </div>
            )}

            {/* Success Toast */}
            {toast && (
                <div className="success-toast">
                    <span>✓</span>
                    {toast}
                </div>
            )}

        </div>
    );
}

export default App;
