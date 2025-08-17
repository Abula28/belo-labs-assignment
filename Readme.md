# Student Management System - Developer Skill Test

A comprehensive full-stack web application for managing school operations including students, staff, classes, notices, and leave management. This project serves as a skill assessment platform for Frontend, Backend, and Blockchain developers.

## Project Architecture

```
skill-test/
├── frontend/           # React + TypeScript + Material-UI
├── backend/            # Node.js + Express + PostgreSQL
├── seed_db/            # Database schema and seed data
└── README.md           # This file
```

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL (v12 or higher)
- npm or yarn

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env  # Configure your environment variables
npm start
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### 3. Access the Application

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5007
- **Demo Credentials**:
  - Email: `admin@school-admin.com`
  - Password: `3OU4zn3q6Zh9`

### Database Setup

```bash
# Create PostgreSQL database
createdb school_mgmt

# Run database migrations
psql -d school_mgmt -f seed_db/tables.sql
psql -d school_mgmt -f seed_db/seed-db.sql
```

## Skill Test Problems & Solutions

### Problem 1: Frontend Developer Challenge

**Fix "Add New Notice" Page**

Fixed binding issue with description field so it saves correctly.

### Problem 2: Backend Developer Challenge (Solved)

**Complete CRUD Operations in Student Management**

**Location**: `/src/modules/students/students-controller.js`

**Implementation**: I added full Create, Read, Update, Delete operations with proper PostgreSQL integration and FK-aware cleanup (ensuring user_profiles rows are deleted before their linked users).

## Technology Stack

- **Frontend**: React 18, TypeScript, MUI v6, Redux Toolkit
- **Backend**: Node.js, Express.js, PostgreSQL, JWT, Argon2
- **Blockchain**: Ethereum/Polygon, Web3, IPFS (Planned)
- **Go Service**: Golang, REST API, PDF generation (Planned)
- **DevOps**: Docker, Docker Compose

## API Endpoints

### Students

- `GET /api/v1/students` – List all students
- `POST /api/v1/students` – Create student
- `PUT /api/v1/students/:id` – Update student
- `DELETE /api/v1/students/:id` – Delete student (FK-aware cleanup)

## Contributing

1. Fork repo
2. Create branch (`git checkout -b feature/amazing-feature`)
3. Commit (`git commit -m "Add feature"`)
4. Push (`git push origin feature/amazing-feature`)
5. Open PR

## License

MIT License.

---

**Current Status: Problem 1 (Frontend) and Problem 2 (Backend CRUD with FK-aware cleanup) are solved and working.**
