
import { useCallback, useEffect, useState } from "react";
import {
  createPatient,
  deletePatient,
  getApiAbout,
  getApiHome,
  getPatient,
  getPatients,
  sortPatients,
  updatePatient,
} from "../api/patients";
import PatientForm from "../components/PatientForm";
import PatientTable from "../components/PatientTable";
import PatientDetails from "../components/PatientDetails";
import type {
  Patient,
  PatientCreate,
  PatientUpdate,
  SortField,
  SortOrder,
} from "../types/patient";

type FormMode = "create" | "edit" | null;

export default function Dashboard() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [formMode, setFormMode] = useState<FormMode>(null);
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [sortBy, setSortBy] = useState<SortField>("height_cm");
  const [order, setOrder] = useState<SortOrder>("asc");
  const [apiInfo, setApiInfo] = useState("Checking backend...");

  const loadPatients = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      setPatients(await getPatients());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load patients.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPatients();

    Promise.all([getApiHome(), getApiAbout()])
      .then(([home, about]) => {
        setApiInfo(
          `Connected · ${JSON.stringify(home)} · ${JSON.stringify(about)}`,
        );
      })
      .catch(() => setApiInfo("Backend information unavailable."));
  }, [loadPatients]);

  async function handleSort() {
    setLoading(true);
    setError("");

    try {
      setPatients(await sortPatients(sortBy, order));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Sorting failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleView(patient: Patient) {
    setError("");
    setNotice("");

    try {
      setSelectedPatient(await getPatient(patient.patient_id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load patient.");
    }
  }

  function handleEdit(patient: Patient) {
    setEditingPatient(patient);
    setFormMode("edit");
    setSelectedPatient(null);
    setNotice("");
  }

  async function handleSave(data: PatientCreate | PatientUpdate) {
    if (formMode === "edit" && editingPatient) {
      await updatePatient(editingPatient.patient_id, data as PatientUpdate);
      setNotice("Patient updated successfully.");
    } else {
      await createPatient(data as PatientCreate);
      setNotice("Patient created successfully.");
    }

    setFormMode(null);
    setEditingPatient(null);
    await loadPatients();
  }

  async function handleDelete(patient: Patient) {
    const confirmed = window.confirm(
      `Delete patient ${patient.name} (${patient.patient_id})?`,
    );

    if (!confirmed) return;

    setError("");
    setNotice("");

    try {
      await deletePatient(patient.patient_id);
      setNotice("Patient deleted successfully.");

      if (selectedPatient?.patient_id === patient.patient_id) {
        setSelectedPatient(null);
      }

      if (editingPatient?.patient_id === patient.patient_id) {
        setEditingPatient(null);
        setFormMode(null);
      }

      await loadPatients();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete patient.");
    }
  }

  return (
    <main className="dashboard">
      <header className="header">
        <div>
          <p className="eyebrow">PATIENT MANAGEMENT SYSTEM</p>
          <h1>Dashboard</h1>
          <p className="subtitle">
            Manage patient records through your FastAPI backend.
          </p>
        </div>

        <div className="header-actions">
          <button className="secondary" onClick={() => void loadPatients()}>
            Refresh
          </button>
          <button onClick={() => {
            setEditingPatient(null);
            setFormMode("create");
            setSelectedPatient(null);
            setNotice("");
          }}>
            + Add Patient
          </button>
        </div>
      </header>

      <section className="stats">
        <article className="stat-card">
          <span>Total Patients</span>
          <h2>{patients.length}</h2>
          <p>Records currently displayed</p>
        </article>

        <article className="stat-card">
          <span>Backend</span>
          <h2 className="backend-status">
            {apiInfo.startsWith("Connected") ? "Online" : "Check"}
          </h2>
          <p>FastAPI · 127.0.0.1:8000</p>
        </article>
      </section>

      <p className="api-info">{apiInfo}</p>

      {error && <p className="error">{error}</p>}
      {notice && <p className="success">{notice}</p>}

      {formMode && (
        <section className="panel form-panel">
          <PatientForm
            initialPatient={formMode === "edit" ? editingPatient : null}
            onSubmit={handleSave}
            onCancel={() => {
              setFormMode(null);
              setEditingPatient(null);
            }}
          />
        </section>
      )}

      {selectedPatient && (
        <section className="panel">
          <PatientDetails
            patient={selectedPatient}
            onClose={() => setSelectedPatient(null)}
          />
        </section>
      )}

      <section className="panel">
        <div className="panel-header">
          <div>
            <h2>Patient Records</h2>
            <p>View and manage records stored by your API.</p>
          </div>
        </div>

        <div className="sort-controls">
          <label>
            Sort by
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortField)}
            >
              <option value="height_cm">Height</option>
              <option value="weight_kg">Weight</option>
              <option value="bmi">BMI</option>
            </select>
          </label>

          <label>
            Order
            <select
              value={order}
              onChange={(e) => setOrder(e.target.value as SortOrder)}
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </label>

          <button onClick={() => void handleSort()}>Apply Sort</button>
          <button className="secondary" onClick={() => void loadPatients()}>
            Reset
          </button>
        </div>

        {loading ? (
          <p className="status">Loading patients...</p>
        ) : (
          <PatientTable
            patients={patients}
            onView={(patient) => void handleView(patient)}
            onEdit={handleEdit}
            onDelete={(patient) => void handleDelete(patient)}
          />
        )}
      </section>
    </main>
  );
}
