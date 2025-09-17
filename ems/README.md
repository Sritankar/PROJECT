## Employee Management System

### Stack
- Backend: ASP.NET Core 8 Web API, EF Core (MySQL via Pomelo), Identity + JWT
- Frontend: React + TypeScript (Vite)
- Reporting: QuestPDF (PDF), ClosedXML (Excel)

### Prerequisites
- .NET 8 SDK
- Node.js 18+ and npm
- MySQL 8 running locally, or update `ConnectionStrings:DefaultConnection` in `Ems.Api/appsettings.json` accordingly

### Backend
1. Configure DB in `Ems.Api/appsettings.json`.
2. Run API:
```bash
cd Ems.Api
dotnet run --urls http://localhost:5111
```
Open Swagger at `http://localhost:5111/swagger`.

Auth endpoints:
- POST `/api/auth/register` { email, fullName, password }
- POST `/api/auth/login` { email, password } => { token }

Protected endpoints:
- `/api/employees`, `/api/departments`, `/api/attendance`, `/api/reports/*`

If you have MySQL available, create DB and run EF migrations:
```bash
dotnet tool install --global dotnet-ef
export PATH="$PATH:$HOME/.dotnet/tools"
dotnet ef migrations add InitialCreate
dotnet ef database update
```

### Frontend
1. Update `frontend/.env` `VITE_API_URL` if the API port differs.
2. Run app:
```bash
cd frontend
npm install
npm run dev -- --port 5173
```

Login first, then explore Employees, Departments, Attendance, and Reports.

### Notes
- The API attempts to auto-apply migrations on startup if the DB is reachable.
- For production, replace the JWT secret and configure HTTPS.
