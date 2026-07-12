# GlowCart Backend

Backend service for GlowCart, a multi-brand skincare e-commerce application built with Node.js, Express, PostgreSQL, and Prisma.

## Tech Stack
- **Runtime:** Node.js (ES Modules)
- **Framework:** Express
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Validation:** Zod
- **Authentication:** JWT & bcryptjs
- **Logging:** Morgan

---

## Getting Started

Follow these steps to set up and run the backend server locally.

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [PostgreSQL](https://www.postgresql.org/) database running locally or hosted

### 2. Install Dependencies
Navigate to the `backend` directory and run:
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to a new file named `.env`:
```bash
cp .env.example .env
```
Open `.env` and configure your credentials:
* `PORT`: Port on which the backend server will run (default is `5000`).
* `DATABASE_URL`: PostgreSQL connection URL (e.g., `postgresql://username:password@localhost:5432/glowcart?schema=public`).
* `JWT_SECRET`: A secure random string for JWT sign/verification.
* `FRONTEND_URL`: URL of your frontend (for CORS validation, e.g., `http://localhost:5173`).
* `NODE_ENV`: Current environment (`development`, `production`, or `test`).

### 4. Database Setup & Migrations
Ensure PostgreSQL is running and the database specified in `DATABASE_URL` is accessible.

#### A. Generate Prisma Client
Generates the Prisma Client wrapper for type-safe database queries:
```bash
npm run prisma:generate
```

#### B. Run Database Migrations
Create and apply database migrations to match your Prisma schema:
```bash
npm run prisma:migrate
```

#### C. Seed the Database
Populate the database with initial demo data (brands, products, admin, users):
```bash
npm run prisma:seed
```

### 5. Run the Server

#### Development Mode (with hot-reload via nodemon)
```bash
npm run dev
```

#### Production Mode
```bash
npm start
```

---

## API Documentation

### Base URL
All API requests should be made to:
```
http://localhost:5000/api/v1
```

### Health Check
Check if the server is healthy:
- **URL:** `/health`
- **Method:** `GET`
- **Response:**
  ```json
  {
    "success": true,
    "message": "GlowCart API is running",
    "timestamp": "2026-07-12T08:30:00.000Z"
  }
  ```
