MediCare Admin – Patient Admission Management System

A full-stack web application designed to manage hospital patient admissions and records. It provides an interactive dashboard, patient management features, and CRUD operations through a Django REST API.

🚀 Live Demo

- Frontend: https://medicare-admin-kappa.vercel.app/
- Backend API: https://medicare-admin-backend-ud36.onrender.com/api/patients/
- GitHub Repository: https://github.com/Preetham2310/Medicare-Admin

📌 Project Overview

MediCare Admin is a patient admission management application that helps hospital administrators manage patient information efficiently.

The application allows users to add new patients, view patient records, search and filter records, update admission details, and delete records with confirmation.

The frontend communicates with a Django REST Framework backend, while patient data is stored in a PostgreSQL database hosted on Neon.

✨ Key Features

1. Dashboard

- Overview of total registered patients.
- Displays admitted and discharged patient counts.
- Shows available ward categories, doctors, and departments.
- Clean and user-friendly dashboard interface.

2. Patient Management

- Add new patient records.
- View all registered patients.
- Update existing patient information.
- Delete patient records.
- Search patients by name, doctor, department, or ward.
- Filter records by ward, department, and doctor.
- Reset filters to view all records.

3. Form Validation

The patient admission form includes validation to help ensure that submitted information is complete and valid.

- Mandatory field validation.
- Patient name validation.
- Age validation.
- Gender selection validation.
- Ward and department selection validation.
- Doctor selection validation.
- Admission date validation.
- Patient status selection validation.

4. User Feedback and Confirmation

- Success notification after adding a patient.
- Success notification after updating patient details.
- Success notification after deleting a patient.
- Confirmation dialog before deleting a patient record.
- Error feedback when an operation cannot be completed.

5. REST API Integration

- Django REST Framework provides the backend API.
- React frontend communicates with the backend using HTTP requests.
- Patient records are stored in a PostgreSQL database.
- Supports Create, Read, Update, and Delete (CRUD) operations.

🖥️ Screenshots

1. Backend API – Patient List

The Django REST Framework API returns patient records successfully, demonstrating backend and database connectivity.

"Backend API" (screenshots/01-backend-api.png)

2. Dashboard

Displays patient statistics, ward categories, doctors, and departments.

"Dashboard" (screenshots/02-dashboard.png)

3. Patient List

Displays registered patients with search, filtering, and record management options.

"Patient List" (screenshots/03-patient-list.png)

4. Edit Patient Details

Allows administrators to update patient admission information with form validation.

"Edit Patient" (screenshots/04-edit-patient.png)

5. Success Notification

Displays a success notification after creating, updating, or deleting a patient record.

"Success Notification" (screenshots/05-success-notification.png)

6. Delete Confirmation

Displays a confirmation dialog before permanently deleting a patient record.

"Delete Confirmation" (screenshots/06-delete-confirmation.png)

🛠️ Technology Stack

Frontend

- React.js
- Vite
- JavaScript
- HTML5
- CSS3

Backend

- Python
- Django
- Django REST Framework
- REST API

Database

- PostgreSQL (Neon)
- SQLite (local development fallback)

Deployment and Tools

- Git and GitHub
- Vercel – Frontend deployment
- Render – Backend deployment
- Neon – PostgreSQL database hosting
- VS Code

🔗 API Endpoints

Method| Endpoint| Description
GET| "/api/patients/"| Retrieve all patients
POST| "/api/patients/"| Create a patient
GET| "/api/patients/<id>/"| Retrieve a patient
PUT| "/api/patients/<id>/"| Update a patient
DELETE| "/api/patients/<id>/"| Delete a patient

⚙️ Local Setup Instructions

Prerequisites

- Python 3.10 or later
- Node.js and npm
- Git

1. Clone the repository

git clone https://github.com/Preetham2310/Medicare-Admin.git
cd Medicare-Admin

2. Backend Setup

Install the Python dependencies:

pip install -r requirements.txt

Create a ".env" file in the project root and configure your local environment variables using ".env.example" as a reference.

Run database migrations:

python manage.py migrate

Start the Django development server:

python manage.py runserver

Backend API:

http://127.0.0.1:8000/api/patients/

3. Frontend Setup

Open another terminal:

cd Frontend/my-app
npm install

Create a ".env" file using the frontend ".env.example" as a reference and configure the backend API base URL:

VITE_API_BASE_URL=http://127.0.0.1:8000/api

Start the frontend:

npm run dev

Open the local frontend URL displayed in the terminal, usually:

http://localhost:5173

📁 Project Structure

Medicare-Admin/
│
├── Frontend/
│   └── my-app/
│       ├── src/
│       ├── public/
│       ├── package.json
│       └── .env.example
│
├── Patient_Admission_Management_app/
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
│
├── myapp/
│   ├── migrations/
│   ├── models.py
│   ├── serializers.py
│   ├── views.py
│   └── urls.py
│
├── screenshots/
├── manage.py
├── requirements.txt
├── .env.example
└── README.md

☁️ Deployment Architecture

- Frontend: Hosted on Vercel.
- Backend: Hosted on Render.
- Database: Hosted on Neon PostgreSQL.
- Communication: React frontend connects to Django REST API using the configured API base URL.

🔒 Security Notes

- Environment variables are used for sensitive configuration.
- Secret keys and database credentials are not included in the repository.
- ".env" files are excluded through ".gitignore".
- ".env.example" provides placeholder configuration for developers.

Note: This project is intended for demonstration and learning purposes. Do not use real patient or confidential medical information in this demo application.

👨‍💻 Author

Preetham N

GitHub: https://github.com/Preetham2310

---

⭐ If you find this project useful, feel free to explore the repository and share your feedback.
