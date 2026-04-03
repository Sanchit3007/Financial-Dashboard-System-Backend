# Finance Dashboard API

A robust, role-based RESTful API for managing financial records and generating dashboard analytics. Built as a comprehensive backend engineering assessment to demonstrate database modeling, authentication, authorization, and data aggregation.

## 🚀 Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Language:** TypeScript
* **Database:** SQLite (Chosen for portability and ease of evaluation)
* **ORM:** Prisma
* **Authentication:** JSON Web Tokens (JWT) & bcryptjs

## ⚙️ Prerequisites

Before you begin, ensure you have the following installed on your machine:
* [Node.js](https://nodejs.org/) (v18 or higher recommended)
* npm (comes with Node.js)

## 🛠️ Setup & Installation

**1. Clone the repository**
\`\`\`bash
git clone <your-repository-url>
cd finance-dashboard-backend
\`\`\`

**2. Install dependencies**
\`\`\`bash
npm install
\`\`\`

**3. Configure Environment Variables**
Create a `.env` file in the root directory and add the following keys:
\`\`\`env
PORT=3000
DATABASE_URL="file:./dev.db"
JWT_SECRET="your_super_secret_jwt_key"
\`\`\`

**4. Initialize the Database**
Run the Prisma migrations to generate the SQLite database and schema tables.
\`\`\`bash
npx prisma migrate dev --name init
\`\`\`

**5. Start the Development Server**
\`\`\`bash
npm run dev
\`\`\`
The server will start running at `http://localhost:3000`.

## 🔐 Role-Based Access Control (RBAC)

The API enforces strict security access control using custom middleware. Users are assigned one of three roles:
* **VIEWER:** Restricted access. (Cannot modify data).
* **ANALYST:** Read-only access to records and full access to dashboard summary aggregations.
* **ADMIN:** Full CRUD access to manage users, financial records, and view dashboard analytics.

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user (Requires `email`, `password`, `role`) | No |
| `POST` | `/api/auth/login` | Login to receive a JWT token | No |

### Financial Records
*Requires Bearer Token in `Authorization` header.*

| Method | Endpoint | Description | Allowed Roles |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/records` | Create a new financial record | `ADMIN` |
| `GET` | `/api/records` | Fetch all records (supports query filters) | `ADMIN`, `ANALYST` |
| `PUT` | `/api/records/:id` | Update an existing record | `ADMIN` |
| `DELETE` | `/api/records/:id` | Delete a record | `ADMIN` |

### Dashboard Analytics
*Requires Bearer Token in `Authorization` header.*

| Method | Endpoint | Description | Allowed Roles |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/dashboard/summary` | Returns total income, total expenses, and net balance | `ADMIN`, `ANALYST` |
| `GET` | `/api/dashboard/category-totals`| Returns sum of amounts grouped by category | `ADMIN`, `ANALYST` |

## 🧠 Design Decisions & Trade-offs

* **SQLite over PostgreSQL:** While PostgreSQL is standard for production financial ledgers, SQLite was chosen for this assessment to ensure the reviewer does not need to spin up a Docker container or configure a local database server just to evaluate the code.
* **Prisma Aggregations:** Instead of fetching all records and calculating totals in memory (which bottlenecks scaling), the dashboard endpoints utilize Prisma's native `aggregate` and `groupBy` functions to perform mathematical calculations directly at the database layer.
* **Centralized Error Handling:** Implemented a global error-handling middleware to catch unexpected application crashes and return clean, standardized JSON responses.

## 📁 Project Structure

\`\`\`text
src/
├── middleware/
│   └── auth.ts        # JWT validation and RBAC guards
├── routes/
│   ├── auth.ts        # Registration and login logic
│   ├── dashboard.ts   # Data aggregation endpoints
│   └── records.ts     # CRUD operations for finances
├── db.ts              # Prisma Client initialization
└── index.ts           # Express server setup and routing
\`\`\`