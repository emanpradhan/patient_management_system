
export type Gender = "Male" | "Female" | "Intersex" | "Unknown";

export type BloodGroup =
  | "A+"
  | "A-"
  | "B+"
  | "B-"
  | "AB+"
  | "AB-"
  | "O+"
  | "O-";

export interface Patient {
  patient_id: string;
  name: string;
  age: number;
  city: string;
  gender: Gender;
  sex: Gender;
  height_cm: number;
  weight_kg: number;
  blood_group: BloodGroup;
  bmi: number;
  verdict: string;
}

export interface PatientCreate {
  patient_id: string;
  name: string;
  age: number;
  city: string;
  gender: Gender;
  sex: Gender;
  height_cm: number;
  weight_kg: number;
  blood_group: BloodGroup;
}

export type PatientUpdate = Partial<Omit<PatientCreate, "patient_id">>;

export type SortField = "height_cm" | "weight_kg" | "bmi";
export type SortOrder = "asc" | "desc";
