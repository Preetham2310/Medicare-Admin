

import { useState } from "react";
import "./PatientsPage.css";

function PatientsPage({ patients, onEditPatient, onDeletePatient }) {
    const [search, setSearch] = useState("");
    const [selectedWard, setSelectedWard] = useState("");
    const [selectedDepartment, setSelectedDepartment] = useState("");
    const [selectedDoctor, setSelectedDoctor] = useState("");

    // Fixed options for frontend and backend consistency
    const wards = [
        "General Ward",
        "ICU",
        "Emergency Ward",
        "Private Ward",
        "Pediatric Ward"
    ];

    const departments = [
        "Cardiology",
        "Neurology",
        "Orthopedics",
        "General Medicine",
        "Pediatrics",
        "Dermatology"
    ];

    const doctors = [
        "Dr. Rajesh Kumar",
        "Dr. Priya Sharma",
        "Dr. Arjun Reddy",
        "Dr. Sneha Rao",
        "Dr. Vikram Patel",
        "Dr. Ananya Singh"
    ];

    // Search and filter patients
    const filteredPatients = patients.filter((patient) => {
        const searchValue = search.toLowerCase().trim();

        const matchesSearch =
            patient.name.toLowerCase().includes(searchValue) ||
            patient.doctor.toLowerCase().includes(searchValue) ||
            patient.department.toLowerCase().includes(searchValue) ||
            patient.ward.toLowerCase().includes(searchValue);

        const matchesWard =
            !selectedWard || patient.ward === selectedWard;

        const matchesDepartment =
            !selectedDepartment ||
            patient.department === selectedDepartment;

        const matchesDoctor =
            !selectedDoctor || patient.doctor === selectedDoctor;

        return (
            matchesSearch &&
            matchesWard &&
            matchesDepartment &&
            matchesDoctor
        );
    });

    // Clear all search and filter values
    const handleReset = () => {
        setSearch("");
        setSelectedWard("");
        setSelectedDepartment("");
        setSelectedDoctor("");
    };

    return (
        <section className="patients-page">

            <div className="patients-heading">
                <h1>Patients</h1>
                <p>View and manage all hospital patient records.</p>
            </div>

            <div className="patient-filters">

                {/* Search */}
                <input
                    type="text"
                    placeholder="Search by patient, doctor, department or ward..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                {/* Ward Filter */}
                <select
                    value={selectedWard}
                    onChange={(e) => setSelectedWard(e.target.value)}
                >
                    <option value="">All Wards</option>
                    {wards.map((ward) => (
                        <option key={ward} value={ward}>
                            {ward}
                        </option>
                    ))}
                </select>

                {/* Department Filter */}
                <select
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                >
                    <option value="">All Departments</option>
                    {departments.map((department) => (
                        <option key={department} value={department}>
                            {department}
                        </option>
                    ))}
                </select>

                {/* Doctor Filter */}
                <select
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                >
                    <option value="">All Doctors</option>
                    {doctors.map((doctor) => (
                        <option key={doctor} value={doctor}>
                            {doctor}
                        </option>
                    ))}
                </select>

                <button
                    type="button"
                    className="reset-filter-btn"
                    onClick={handleReset}
                >
                    Reset Filters
                </button>

            </div>

            {/* Patient Count */}
            <p className="patient-count">
                Showing {filteredPatients.length} of {patients.length} patients
            </p>

            {/* Patients Table */}
            <div className="patients-table-container">
                <table className="patients-table">

                    <thead>
                        <tr>
                            <th>Patient ID</th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Gender</th>
                            <th>Ward</th>
                            <th>Department</th>
                            <th>Doctor</th>
                            <th>Admission Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredPatients.length > 0 ? (
                            filteredPatients.map((patient) => (
                                <tr key={patient.id}>
                                    <td>
                                        PAT{String(patient.id).padStart(3, "0")}
                                    </td>
                                    <td>{patient.name}</td>
                                    <td>{patient.age}</td>
                                    <td>{patient.gender}</td>
                                    <td>{patient.ward}</td>
                                    <td>{patient.department}</td>
                                    <td>{patient.doctor}</td>
                                    <td>{patient.admissionDate}</td>
                                    <td>
                                        <span
                                            className={`patient-status ${patient.status.toLowerCase()}`}
                                        >
                                            {patient.status}
                                        </span>
                                    </td>

                                    {/* Edit and Delete Actions */}
                                    <td>
                                        <div className="patient-actions">

                                            <button
                                                type="button"
                                                className="edit-patient-btn"
                                                onClick={() => onEditPatient(patient)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                type="button"
                                                className="delete-patient-btn"
                                                onClick={() => onDeletePatient(patient)}
                                            >
                                                Delete
                                            </button>

                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="10" className="no-patients">
                                    No patients found.
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>
            </div>

        </section>
    );
}

export default PatientsPage;
