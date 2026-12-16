
import "./Dashboard.css";

function DashboardSummary({ patients }) {

  // Calculate patient statistics from database records
  const totalPatients = patients.length;

  const admittedPatients = patients.filter(
    (patient) => patient.status === "Admitted"
  ).length;

  const dischargedPatients = patients.filter(
    (patient) => patient.status === "Discharged"
  ).length;

  // Fixed hospital categories
  const wardCategories = 5;
  const doctorCount = 6;
  const departmentCount = 6;

  // Dashboard card information
  const cards = [
    {
      title: "Total Patients",
      count: totalPatients,
      description: "All registered patients",
      icon: "👥",
      color: "blue"
    },
    {
      title: "Admitted",
      count: admittedPatients,
      description: "Currently in hospital",
      icon: "🏥",
      color: "green"
    },
    {
      title: "Discharged",
      count: dischargedPatients,
      description: "Patients discharged",
      icon: "↗",
      color: "orange"
    },
    {
      title: "Ward Categories",
      count: wardCategories,
      description: "Available ward types",
      icon: "🛏️",
      color: "purple"
    },
    {
      title: "Doctors",
      count: doctorCount,
      description: "Available doctors",
      icon: "👨‍⚕️",
      color: "blue"
    },
    {
      title: "Departments",
      count: departmentCount,
      description: "Available departments",
      icon: "🏢",
      color: "green"
    }
  ];

  return (
    <div className="dashboard-summary">

      {cards.map((card) => (
        <div className="summary-card" key={card.title}>

          <div className={`card-icon ${card.color}`}>
            {card.icon}
          </div>

          <h2>{card.count}</h2>

          <h3>{card.title}</h3>

          <p>{card.description}</p>

        </div>
      ))}

    </div>
  );
}

export default DashboardSummary;
