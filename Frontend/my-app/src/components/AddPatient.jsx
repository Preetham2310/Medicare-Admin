
import { useState } from "react";
import "./AddPatient.css";

function AddPatient({ onSave, onCancel, initialData = null }) {

    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        age: initialData?.age ?? "",
        gender: initialData?.gender || "",
        ward: initialData?.ward || "",
        department: initialData?.department || "",
        doctor: initialData?.doctor || "",
        admissionDate: initialData?.admissionDate || "",
        status: initialData?.status || "Admitted"
    });

    const [errors, setErrors] = useState({});
    const [formError, setFormError] = useState("");

    const isEditMode = Boolean(initialData);

    // Dropdown options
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

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value
        }));

        setErrors((previousErrors) => ({
            ...previousErrors,
            [name]: ""
        }));

        setFormError("");
    };

    // Form validation
    const validateForm = () => {
        const newErrors = {};

        // Patient Name
        if (!formData.name.trim()) {
            newErrors.name = "Patient name is required";
        } else if (!/^[A-Za-z ]+$/.test(formData.name.trim())) {
            newErrors.name = "Name should contain letters and spaces only";
        }

        // Age
        if (formData.age === "") {
            newErrors.age = "Age is required";
        } else if (
            !/^\d+$/.test(String(formData.age)) ||
            Number(formData.age) < 0 ||
            Number(formData.age) > 120
        ) {
            newErrors.age = "Age must be a whole number between 0 and 120";
        }

        // Gender
        if (!["Male", "Female", "Other"].includes(formData.gender)) {
            newErrors.gender = "Please select a valid gender";
        }

        // Ward
        if (!wards.includes(formData.ward)) {
            newErrors.ward = "Please select a valid ward";
        }

        // Department
        if (!departments.includes(formData.department)) {
            newErrors.department = "Please select a valid department";
        }

        // Doctor
        if (!doctors.includes(formData.doctor)) {
            newErrors.doctor = "Please select a valid doctor";
        }

       
        // Admission Date
        const today = new Date();

        const localToday = [
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0")
        ].join("-");

        if (!formData.admissionDate) {
            newErrors.admissionDate = "Admission date is required";
        } else {
            const [year, month, day] = formData.admissionDate
                .split("-")
                .map(Number);

            const enteredDate = new Date(year, month - 1, day);

            const isValidDate =
                /^\d{4}-\d{2}-\d{2}$/.test(formData.admissionDate) &&
                enteredDate.getFullYear() === year &&
                enteredDate.getMonth() === month - 1 &&
                enteredDate.getDate() === day;

            if (!isValidDate) {
                newErrors.admissionDate = "Please enter a valid date";
            } else if (formData.admissionDate > localToday) {
                newErrors.admissionDate = "Future dates are not allowed";
            }
        }


        // Status
        if (!["Admitted", "Discharged"].includes(formData.status)) {
            newErrors.status = "Please select a valid status";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // Submit form
    const handleSubmit = (e) => {
        e.preventDefault();

        setFormError("");

        if (!validateForm()) {
            setFormError(
                "Please fill the form properly before submitting."
            );
            return;
        }

        onSave({
            ...formData,
            name: formData.name.trim(),
            age: Number(formData.age),
            ...(isEditMode && { id: initialData.id })
        });
    };

    return (
        <div className={isEditMode ? "patient-modal-overlay" : ""}>

            <section className={`add-patient-page ${isEditMode ? "patient-modal-content" : ""}`}>

                {/* Form Heading */}
                <div className="add-patient-heading">
                    <h1>
                        {isEditMode
                            ? "Edit Patient Details"
                            : "Add New Patient"}
                    </h1>

                    <p>
                        {isEditMode
                            ? "Update the patient's admission information."
                            : "Enter patient details to create a new admission record."}
                    </p>
                </div>

                <form
                    className="add-patient-form"
                    onSubmit={handleSubmit}
                    noValidate
                >

                    {/* General Form Warning */}
                    {formError && (
                        <div className="form-warning">
                            ⚠️ {formError}
                        </div>
                    )}

                    <div className="form-grid">

                        {/* Patient Name */}
                        <div className="form-group">
                            <label>Patient Name *</label>

                            <input
                                type="text"
                                name="name"
                                placeholder="Enter patient name"
                                value={formData.name}
                                onChange={handleChange}
                            />

                            {errors.name && (
                                <span className="form-error">
                                    {errors.name}
                                </span>
                            )}
                        </div>

                        {/* Age */}
                        <div className="form-group">
                            <label>Age *</label>

                            <input
                                type="number"
                                name="age"
                                min="0"
                                max="120"
                                step="1"
                                placeholder="Enter age"
                                value={formData.age}
                                onChange={handleChange}
                            />

                            {errors.age && (
                                <span className="form-error">
                                    {errors.age}
                                </span>
                            )}
                        </div>

                        {/* Gender */}
                        <div className="form-group">
                            <label>Gender *</label>

                            <select
                                name="gender"
                                value={formData.gender}
                                onChange={handleChange}
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>

                            {errors.gender && (
                                <span className="form-error">
                                    {errors.gender}
                                </span>
                            )}
                        </div>

                        {/* Ward */}
                        <div className="form-group">
                            <label>Ward *</label>

                            <select
                                name="ward"
                                value={formData.ward}
                                onChange={handleChange}
                            >
                                <option value="">Select Ward</option>

                                {wards.map((ward) => (
                                    <option key={ward} value={ward}>
                                        {ward}
                                    </option>
                                ))}
                            </select>

                            {errors.ward && (
                                <span className="form-error">
                                    {errors.ward}
                                </span>
                            )}
                        </div>

                        {/* Department */}
                        <div className="form-group">
                            <label>Department *</label>

                            <select
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                            >
                                <option value="">Select Department</option>

                                {departments.map((department) => (
                                    <option key={department} value={department}>
                                        {department}
                                    </option>
                                ))}
                            </select>

                            {errors.department && (
                                <span className="form-error">
                                    {errors.department}
                                </span>
                            )}
                        </div>

                        {/* Doctor */}
                        <div className="form-group">
                            <label>Doctor *</label>

                            <select
                                name="doctor"
                                value={formData.doctor}
                                onChange={handleChange}
                            >
                                <option value="">Select Doctor</option>

                                {doctors.map((doctor) => (
                                    <option key={doctor} value={doctor}>
                                        {doctor}
                                    </option>
                                ))}
                            </select>

                            {errors.doctor && (
                                <span className="form-error">
                                    {errors.doctor}
                                </span>
                            )}
                        </div>

                        {/* Admission Date */}
                        <div className="form-group">
                            <label>Admission Date *</label>

                            <input
                                type="date"
                                name="admissionDate"
                                max={new Date().getFullYear() + "-" +
                                    String(new Date().getMonth() + 1).padStart(2, "0") + "-" +
                                    String(new Date().getDate()).padStart(2, "0")}
                                value={formData.admissionDate}
                                onChange={handleChange}
                            />

                            {errors.admissionDate && (
                                <span className="form-error">
                                    {errors.admissionDate}
                                </span>
                            )}
                        </div>

                        {/* Status */}
                        <div className="form-group">
                            <label>Status *</label>

                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="Admitted">Admitted</option>
                                <option value="Discharged">Discharged</option>
                            </select>

                            {errors.status && (
                                <span className="form-error">
                                    {errors.status}
                                </span>
                            )}
                        </div>

                    </div>

                    {/* Form Actions */}
                    <div className="form-actions">

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={onCancel}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="save-patient-btn"
                        >
                            {isEditMode
                                ? "Update Patient"
                                : "Save Patient"}
                        </button>

                    </div>

                </form>

            </section>
        </div>
    );
}

export default AddPatient;
