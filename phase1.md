You are an expert backend engineer.

The frontend for this skincare e-commerce application is already fully built.

Your job is ONLY to create the backend.

DO NOT modify the frontend.

DO NOT move frontend files.

DO NOT rename frontend folders.

Build the backend beside the existing frontend.

==================================================
PROJECT
==================================================

Multi-brand skincare e-commerce application with:

- Authentication
- Product catalog
- Brands
- Categories
- Wishlist
- Cart
- Orders
- Personalized skincare quiz
- Recommendation engine
- Admin dashboard support

==================================================
TECH STACK
==================================================

Backend
- Node.js
- Express

Database
- PostgreSQL

ORM
- Prisma

Authentication
- JWT
- bcrypt

Validation
- Zod

Logging
- Morgan

Environment
- dotenv

==================================================
FOLDER STRUCTURE
==================================================

Create a clean, scalable structure:

backend/

├── prisma/
│   ├── schema.prisma
│   └── seed.js
│
├── src/
│
│   ├── config/
│   │   ├── db.js
│   │   ├── env.js
│   │   └── cors.js
│   │
│   ├── middleware/
│   │   ├── auth.js
│   │   ├── admin.js
│   │   ├── errorHandler.js
│   │   └── validate.js
│   │
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── product.routes.js
│   │   ├── brand.routes.js
│   │   ├── category.routes.js
│   │   ├── cart.routes.js
│   │   ├── wishlist.routes.js
│   │   ├── order.routes.js
│   │   ├── quiz.routes.js
│   │   └── admin.routes.js
│   │
│   ├── controllers/
│   │
│   ├── services/
│   │
│   ├── repositories/
│   │
│   ├── utils/
│   │
│   ├── constants/
│   │
│   ├── app.js
│   └── server.js
│
├── .env.example
├── package.json
└── README.md

==================================================
INITIAL SETUP
==================================================

Configure:

- Express application
- JSON middleware
- CORS
- Request logging
- Centralized error handling
- Environment configuration
- API versioning

Base API:

/api/v1

==================================================
CONFIGURATION
==================================================

Create:

Database configuration

Environment loader

CORS configuration

Global error handler

JWT helper

Password hashing helper

Validation helper

==================================================
PACKAGE.JSON
==================================================

Configure scripts:

dev

start

prisma:generate

prisma:migrate

prisma:seed

==================================================
ENVIRONMENT VARIABLES
==================================================

Create .env.example

PORT=

DATABASE_URL=

JWT_SECRET=

FRONTEND_URL=

NODE_ENV=

==================================================
README
==================================================

Include:

Project setup

Install dependencies

Create database

Configure environment variables

Generate Prisma client

Run migrations

Seed database

Start development server

API base URL

==================================================
IMPORTANT
==================================================

Do NOT implement:

Database models

Prisma schema

Routes

Controllers

Business logic

Authentication logic

Recommendation engine

Those will be implemented in later phases.

For this phase, only produce the backend project scaffolding, configuration, dependency setup, and application bootstrap so the server can start successfully.