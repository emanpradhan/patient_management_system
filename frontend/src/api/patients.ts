
import { apiRequest } from "./client";
import type {
  Patient,
  PatientCreate,
  PatientUpdate,
  SortField,
  SortOrder,
} from "../types/patient";

export const getApiHome = () =>
  apiRequest<Record<string, unknown>>("/");

export const getApiAbout = () =>
  apiRequest<Record<string, unknown>>("/about");

export const getPatients = () =>
  apiRequest<Patient[]>("/view_patient");

export const getPatient = (patientId: string) =>
  apiRequest<Patient>(
    `/view_patient/${encodeURIComponent(patientId)}`,
  );

export const sortPatients = (
  sortBy: SortField,
  order: SortOrder,
) =>
  apiRequest<Patient[]>(
    `/sort?sort_by=${encodeURIComponent(sortBy)}&order=${order}`,
  );

export const createPatient = (patient: PatientCreate) =>
  apiRequest<Patient>("/create", {
    method: "POST",
    body: JSON.stringify(patient),
  });

export const updatePatient = (
  patientId: string,
  updates: PatientUpdate,
) =>
  apiRequest<Patient>(
    `/edit/${encodeURIComponent(patientId)}`,
    {
      method: "PUT",
      body: JSON.stringify(updates),
    },
  );

export const deletePatient = (patientId: string) =>
  apiRequest<{ message: string; patient: Patient }>(
    `/delete/${encodeURIComponent(patientId)}`,
    { method: "DELETE" },
  );
