
import { useEffect, useState } from "react";
import type {
  BloodGroup,
  Gender,
  Patient,
  PatientCreate,
  PatientUpdate,
} from "../types/patient";

interface Props {
  initialPatient?: Patient | null;
  onSubmit: (data: PatientCreate | PatientUpdate) => Promise<void>;
  onCancel: () => void;
}

const emptyForm: PatientCreate = {
  patient_id: "",
  name: "",
  age: 18,
  city: "",
  gender: "Unknown",
  sex: "Unknown",
  height_cm: 170,
  weight_kg: 60,
  blood_group: "O+",
};

const genders: Gender[] = ["Male", "Female", "Intersex", "Unknown"];
const bloodGroups: BloodGroup[] = [
  "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-",
];

export default function PatientForm({
  initialPatient,
  onSubmit,
  onCancel,
}: Props) {
  const [form, setForm] = useState<PatientCreate>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (initialPatient) {
      const {
        bmi: _bmi,
        verdict: _verdict,
        ...editableFields
      } = initialPatient;

      setForm(editableFields);
    } else {
      setForm(emptyForm);
    }

    setError("");
  }, [initialPatient]);

  function change(
    field: keyof PatientCreate,
    value: string | number,
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (initialPatient) {
        const {
          patient_id: _patientId,
          ...updates
        } = form;

        await onSubmit(updates as PatientUpdate);
      } else {
        await onSubmit(form);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save patient.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="patient-form" onSubmit={handleSubmit}>
      <h2>{initialPatient ? "Edit Patient" : "Add New Patient"}</h2>

      {!initialPatient && (
        <label>
          Patient ID
          <input
            required
            placeholder="PT-001"
            value={form.patient_id}
            onChange={(e) => change("patient_id", e.target.value)}
          />
        </label>
      )}

      <label>
        Full Name
        <input
          required
          value={form.name}
          onChange={(e) => change("name", e.target.value)}
        />
      </label>

      <div className="form-grid">
        <label>
          Age
          <input
            required type="number" min="0"
            value={form.age}
            onChange={(e) => change("age", Number(e.target.value))}
          />
        </label>

        <label>
          City
          <input
            required value={form.city}
            onChange={(e) => change("city", e.target.value)}
          />
        </label>

        <label>
          Gender
          <select
            value={form.gender}
            onChange={(e) => change("gender", e.target.value)}
          >
            {genders.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>

        <label>
          Sex
          <select
            value={form.sex}
            onChange={(e) => change("sex", e.target.value)}
          >
            {genders.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>

        <label>
          Height (cm)
          <input
            required type="number" min="1" step="any"
            value={form.height_cm}
            onChange={(e) => change("height_cm", Number(e.target.value))}
          />
        </label>

        <label>
          Weight (kg)
          <input
            required type="number" min="0.1" step="any"
            value={form.weight_kg}
            onChange={(e) => change("weight_kg", Number(e.target.value))}
          />
        </label>

        <label>
          Blood Group
          <select
            value={form.blood_group}
            onChange={(e) => change("blood_group", e.target.value)}
          >
            {bloodGroups.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>

      {error && <p className="error">{error}</p>}

      <div className="form-actions">
        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : initialPatient ? "Save Changes" : "Create Patient"}
        </button>
        <button type="button" className="secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}
