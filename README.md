# HEALed Project

A full-stack MERN application with a React client and Express server.

## Project Structure

- **client/**: React frontend application.
- **server/**: Express backend API.
- **package.json**: Root configuration to manage both workspaces.
- **docker-compose.yml**: Docker orchestration.

## Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (running locally or URI provided in `.env`)
- (Optional) Docker

### Installation

1.  **Install dependencies**:
    ```bash
    npm install
    # This runs npm install in both client and server folders
    ```

2.  **Environment Setup**:
    - Navigate to `server/` and ensure `.env` exists (check `.env.example`).
    - Default config uses port 5000 and local MongoDB.

### Running the App

**Development Mode** (Run both Client and Server):
```bash
npm run dev
```
- Client: http://localhost:3000
- Server: http://localhost:5000

**Docker**:
```bash
docker-compose up --build
```

### Production

- The client can be built using `npm run build --prefix client`.
- The server is ready to run with `npm start --prefix server`.
