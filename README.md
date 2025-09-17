# Employee Management System

Monorepo: ASP.NET Core Web API (.NET 8) + React (TypeScript, Vite). MySQL database. Features include authentication (JWT), employee/department/attendance CRUD, and report export to PDF/Excel.

## Project Structure

```
ems/
  server/EmployeeManagement.Api   # ASP.NET Core Web API
  web/                            # React + TS app
  infra/docker-compose.yml        # MySQL + API + Web
```

## Quick Start (with Docker)

1. Install Docker and Docker Compose.
2. In `ems/infra`, run:
   - `docker compose up --build`
3. Open the web app at http://localhost:5174
4. Login with username `admin` and password `admin123`.

The API is available at http://localhost:5080/api with Swagger UI at http://localhost:5080/swagger

## Local Development

If you have the .NET SDK and Node.js installed:

- Start MySQL locally or via Docker:
  - `docker run --name ems-mysql -e MYSQL_ROOT_PASSWORD=Password123! -e MYSQL_DATABASE=ems -p 3306:3306 -d mysql:8.0`
- API:
  - `cd ems/server/EmployeeManagement.Api`
  - `dotnet restore && dotnet run --urls http://localhost:5080`
- Web:
  - `cd ems/web`
  - `npm install`
  - `npm run dev`

## Reports

- Excel: `GET /api/reports/employees.xlsx`
- PDF: `GET /api/reports/employees.pdf`

