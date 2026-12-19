from fastapi import FastAPI, HTTPException, Query, Path as FastAPIPath 
import json
from pathlib import Path
from pydantic import BaseModel, Field, computed_field
from typing import Annotated, Literal


# Pydantic Model for creating a patient
class PatientCreate(BaseModel):

    patient_id: Annotated[str, Field(..., description="ID of the patient", examples=["PT-001"], pattern=r"^PT-\d{3,}$")]
    name: Annotated[str,  Field(..., max_length=50, description='Name of the Patient')]
    age: Annotated[int, Field(gt=0, lt=120, description='Enter the age of the patient')]
    city: Annotated[str, Field(..., description='Enter the name of city of the patient')]
    gender: Literal["Male", "Female", "Intersex", "Unknown"]
    sex: Annotated[Literal["Male", "Female", "Intersex", "Unknown"],Field(description="Sex recorded for the patient")]
    height_cm: float = Field(gt=0, le=300, description="Height in centimeters")
    weight_kg: float = Field(gt=0, description="Weight in Kilograms")
    blood_group: Annotated[
        Literal["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"],
        Field(description="Blood group of the patient")
    ]

    @computed_field
    @property
    def bmi(self) -> float:
      height_m = self.height_cm / 100
      bmi = round(self.weight_kg / (height_m ** 2), 2)
      return bmi

    @computed_field
    @property
    def verdict(self) -> str:
      if self.bmi < 18.5:
        return "Underweight"
      elif self.bmi < 25:
        return "Normal"
      elif self.bmi < 30:
        return 'Overweight'
      else:
        return "Obesity range"


app = FastAPI(title="Patient Management System API")


DATA_FILE = Path(__file__).parent / "sample_patients.json"

def load_data():
  with open(DATA_FILE, 'r') as f:
    data = json.load(f)

  return data

def save_data(data):
  with open(DATA_FILE, "w") as f:
      json.dump(data, f, indent=4)

@app.get("/")
def hello():
  return {'message': 'Patient Management System API'}

@app.get("/about")
def about():
  return {'message': 'A fully functional API to manage your patient record'}

@app.get('/view_patient')
def view_patient():
  data = load_data()

  return data

# Using Path we are finding the patient id 
@app.get("/view_patient/{patient_id}")
def get_patient(
    patient_id: str = FastAPIPath(
        ...,
        description="ID of the patient in the database",
        examples=["PT-001"]
    )
):
  patients = load_data()

  for patient in patients:
    if patient["patient_id"] == patient_id:
      return patient

  raise HTTPException(status_code=404, detail="Patient not found")


@app.get("/sort")
def sort_patient(sort_by: str = Query(..., description="Sort on the basis of , height_cm, weight_kg, bmi"),
  order: str = Query('asc', description='sort in asc or desc order')):

  valid_fields = ['height_cm', 'weight_kg', 'bmi']

  if sort_by not in valid_fields:
    raise HTTPException(status_code=404, detail=f"Invalid field select from {valid_fields}")

  if order not in ['asc', 'desc']:
    raise HTTPException(status_code=404, detail='Invalid order select between asc and desc')

  data = load_data()

  sort_order = True if order == 'desc' else False

  sorted_data = sorted(
    data, 
    key=lambda patient: patient.get(sort_by, 0),
    reverse=sort_order
  )
  return sorted_data


# ================CREATING PATIENT THROUGH POST METHOD==================
@app.post('/create', status_code=201)
def create_patient(patient: PatientCreate):
  # Load exixsting patient records
  patients = load_data()

# Check for duplicate patient ID that alrerady exist
  for existing_patient in patients:
    if existing_patient["patient_id"] == patient.patient_id:
      raise HTTPException(
        status_code=409,
        detail="Patient Id already exist"
        )
# Convert Pydantic model in to a dictionary 
  patient_data = patient.model_dump()

#add new patient
  patients.append(patient_data)

# save updated data to JSON file 
  save_data(patients)

  return {
    "message": "Patient created successfully",
    "patient": patient_data
}