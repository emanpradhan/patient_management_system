
import type { Patient } from "../types/patient";

interface Props {
  patients: Patient[];
  onView: (patient: Patient) => void;
  onEdit: (patient: Patient) => void;
  onDelete: (patient: Patient) => void;
}

export default function PatientTable({
  patients,
  onView,
  onEdit,
  onDelete,
}: Props) {
  if (patients.length === 0) {
    return <p className="status">No patient records found.</p>;
  }

  return (
    <div className="table-container">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>City</th>
            <th>Height</th>
            <th>Weight</th>
            <th>BMI</th>
            <th>Blood Group</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((patient) => (
            <tr key={patient.patient_id}>
              <td>{patient.patient_id}</td>
              <td className="patient-name">{patient.name}</td>
              <td>{patient.age}</td>
              <td>{patient.city}</td>
              <td>{patient.height_cm} cm</td>
              <td>{patient.weight_kg} kg</td>
              <td>{patient.bmi}</td>
              <td>
                <span className="blood-group">{patient.blood_group}</span>
              </td>
              <td>
                <div className="table-actions">
                  <button onClick={() => onView(patient)}>View</button>
                  <button onClick={() => onEdit(patient)}>Edit</button>
                  <button
                    className="danger"
                    onClick={() => onDelete(patient)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
