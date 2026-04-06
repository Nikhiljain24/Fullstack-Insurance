# Insurance Dashboard - Full Stack Practice Project

This project consists of a Next.js (frontend) and an Express (backend) application for managing insurance policies.

## Project Structure
- `practice-nextjs/`: Frontend application (Next.js, Zustand, Vanilla CSS)
- `server/`: Backend server (Node.js, Express, TypeScript)

## Prerequisites
- Node.js installed on your machine.
- `npm` or `yarn` installed.

## How to Get Started

### 1. Setup the Backend
Navigate to the `server` directory and install the necessary dependencies:
```bash
cd server
npm install
```
Then, start the backend server in development mode:
```bash
npm run dev
```
The server will run on `http://localhost:5000`.

### 2. Setup the Frontend
Open a new terminal, navigate to the `practice-nextjs` directory and install the dependencies:
```bash
cd practice-nextjs
npm install
```
Then, start the frontend in development mode:
```bash
npm run dev
```
The application will be available at `http://localhost:3000`.

## Features
- **Role-based Authentication**: Dashboards for Agents, Admins, and Superadmins.
- **Policy Management**: View, create, and update policy status.
- **State Management**: Zustand for efficient frontend state handling.
- **API Integration**: RESTful endpoints for data persistence (currently in-memory).

## License
MIT
