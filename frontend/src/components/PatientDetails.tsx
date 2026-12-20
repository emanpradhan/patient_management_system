
import type { Patient } from "../types/patient";

interface PatientDetailsProps {
  patient: Patient | null;
  onClose: () => void;
}

export default function PatientDetails({
  patient,
  onClose,
}: PatientDetailsProps) {
  if (!patient) return null;

  const fields: [string, string | number][] = [
    ["Patient ID", patient.patient_id],
    ["Name", patient.name],
    ["Age", patient.age],
    ["City", patient.city],
    ["Gender", patient.gender],
    ["Sex", patient.sex],
    ["Height", `${patient.height_cm} cm`],
    ["Weight", `${patient.weight_kg} kg`],
    ["Blood Group", patient.blood_group],
    ["BMI", patient.bmi],
    ["Verdict", patient.verdict],
  ];

  return (
    <div className="details-panel">
      <div className="panel-header">
        <div>
          <h2>Patient Details</h2>
          <p>Full record for {patient.name}</p>
        </div>

        <button className="secondary" onClick={onClose}>
          Close
        </button>
      </div>

      <div className="details-grid">
        {fields.map(([label, value]) => (
          <div className="detail-item" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
