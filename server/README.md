# Insurance Dashboard - Backend

A Node.js Express server with TypeScript for the Insurance Dashboard.

## Features
- Role-Based Access Control (RBAC): Agent, Admin, SuperAdmin.
- Policy Management: Create, update status, and manage policy lifecycle.
- Persistence: PostgreSQL database with Prisma ORM.
- TypeScript for type safety.
- CORS enabled for Next.js frontend communication.

## Tech Stack
- **Runtime**: Node.js
- **Framework**: Express
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Language**: TypeScript
- **Tools**: `ts-node-dev` (development), `tsc` (build)

## Getting Started

### Prerequisites
- Node.js installed on your machine.
- `npm` or `yarn` installed.

### Installation
1. Navigate to the server directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Server
To start the server in development mode with hot-reloading:
```bash
npm run dev
```
The server will be available at: `http://localhost:5000`

### Build for Production
To compile TypeScript to JavaScript:
```bash
npm run build
```
The output will be in the `dist` folder. To run the production build:
```bash
npm start
```

### Database Setup
1. Define Postgres database URL in `.env`.
2. Push schema to database:
   ```bash
   npx prisma db push
   ```
3. Generate Prisma client:
   ```bash
   npx prisma generate
   ```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/policies` | Get all policies |
| POST | `/policies` | Create a new policy |
| PUT | `/policies/:id/status` | Update a policy's status |

## Sample Policy Response Format
```json
{
  "id": "1",
  "policyNumber": "POL-1001",
  "clientName": "Rahul Sharma",
  "type": "Life Insurance",
  "status": "draft",
  "premium": 12000,
  "startDate": "2024-01-01",
  "endDate": "2025-01-01",
  "agentId": "agent-1"
}
```
