# Patient Management System

A full-stack Patient Management System built with **FastAPI, Python, Pydantic, React, TypeScript, and Vite**. The application allows users to manage patient records through a REST API and a web-based dashboard.

## Features

- View all patient records.
- Retrieve an individual patient by ID.
- Create new patient records.
- Update existing patient records.
- Delete patient records.
- Sort patients by height, weight, or BMI.
- Validate input data using Pydantic.
- Calculate BMI and display a health verdict.
- Manage records through a modular React dashboard.
- Handle API errors, loading states, and backend connectivity.

## Tech Stack

### Backend
- Python
- FastAPI
- Pydantic
- Uvicorn
- JSON file storage

### Frontend
- React
- TypeScript
- Vite
- CSS
- Fetch API

## Project Structure

```text
patient_managementsystem/
├── backend/
│   ├── main.py
│   ├── sample_patients.json
│   ├── requirements.txt
│   └── README.md
│
├── frontend/
│   └── vite-project/
│       ├── public/
│       ├── src/
│       │   ├── api/
│       │   │   ├── client.ts
│       │   │   └── patients.ts
│       │   ├── components/
│       │   │   ├── PatientForm.tsx
│       │   │   ├── PatientTable.tsx
│       │   │   └── PatientDetails.tsx
│       │   ├── pages/
│       │   │   └── Dashboard.tsx
│       │   ├── types/
│       │   │   └── patient.ts
│       │   ├── App.tsx
│       │   ├── App.css
│       │   └── main.tsx
│       ├── package.json
│       └── vite.config.ts
│
└── README.md
```

## Getting Started

### Prerequisites

Install the following:

- Python 3.12 or another compatible Python version
- Node.js and npm
- Visual Studio Code (recommended)

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd patient_managementsystem
```

Replace the placeholder with your actual GitHub repository URL.

### 2. Set up the backend

Open a terminal in the project root:

```powershell
cd backend
```

Create a virtual environment:

```powershell
python -m venv .venv
```

Activate it in Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install dependencies:

```powershell
python -m pip install -r requirements.txt
```

If Uvicorn is not included in `requirements.txt`, install it:

```powershell
python -m pip install "uvicorn[standard]"
```

Start the FastAPI server:

```powershell
python -m uvicorn main:app --reload
```

The backend should now be available at:

- API base URL: http://127.0.0.1:8000
- Interactive API documentation: http://127.0.0.1:8000/docs
- Alternative API documentation: http://127.0.0.1:8000/redoc

### 3. Set up the frontend

Open a **second terminal** in the project root:

```powershell
cd frontend/vite-project
```

Install dependencies:

```powershell
npm install
```

Start the Vite development server:

```powershell
npm run dev
```

Open the local URL displayed in your terminal, usually:

http://localhost:5173

Keep both development servers running while using the application.

## API Endpoints

The following endpoints are implemented in the backend.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API home information |
| GET | `/about` | API information |
| GET | `/view_patient` | Retrieve all patients |
| GET | `/view_patient/{patient_id}` | Retrieve one patient |
| GET | `/sort?sort_by=height_cm&order=asc` | Sort patient records |
| POST | `/create` | Create a patient |
| PUT | `/edit/{patient_id}` | Update a patient |
| DELETE | `/delete/{patient_id}` | Delete a patient |

### Sorting

Supported sorting fields:

- `height_cm`
- `weight_kg`
- `bmi`

Supported sort orders:

- `asc` — ascending
- `desc` — descending

Example:

```http
GET /sort?sort_by=weight_kg&order=desc
```

### Create a Patient

Example request body (adjust field values to match your backend's validation rules):

```json
{
  "patient_id": "PT-101",
  "name": "Sample Patient",
  "age": 25,
  "city": "Kolkata",
  "gender": "Male",
  "sex": "Male",
  "height_cm": 175,
  "weight_kg": 70,
  "blood_group": "O+"
}
```

Send this JSON to `POST /create`.

## Frontend Architecture

The frontend uses a modular structure to separate responsibilities:

- `api/client.ts` — shared HTTP client and error handling.
- `api/patients.ts` — functions for patient-related API requests.
- `types/patient.ts` — TypeScript interfaces and types.
- `components/PatientTable.tsx` — patient records table.
- `components/PatientForm.tsx` — patient creation and editing form.
- `components/PatientDetails.tsx` — individual patient details.
- `pages/Dashboard.tsx` — dashboard state and application workflows.
- `App.tsx` — application entry component.
- `App.css` — dashboard styling.

## Troubleshooting

### Backend command not found

Activate the virtual environment and use:

```powershell
python -m uvicorn main:app --reload
```

### Frontend cannot connect to backend

1. Verify that the backend is running at `http://127.0.0.1:8000`.
2. Check the API directly at `http://127.0.0.1:8000/view_patient`.
3. Ensure the frontend API URL is correct.
4. Configure FastAPI CORS to allow `http://localhost:5173`.
5. Check the browser console and Network tab for failed requests.

### Missing frontend dependencies

Run this from `frontend/vite-project`:

```powershell
npm install
```

### Data storage

Patient records are stored in `backend/sample_patients.json`. Back up this file before making changes. The current JSON-based storage is intended for learning and development, not concurrent production use.

## Future Improvements

- Replace JSON storage with PostgreSQL or MySQL.
- Add authentication and role-based access control.
- Add pagination and patient search.
- Add automated backend and frontend tests.
- Add Docker support and deployment configuration.
- Improve API validation and centralized error handling.

## Security and Privacy

Use fictional patient information during development. Do not upload real patient records, credentials, environment secrets, or other sensitive information to a public repository.

## License

Choose and add a suitable open-source license before distributing the project.
