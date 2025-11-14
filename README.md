# Mineral Processing Plant Designer

This project is a web application for designing mineral-processing plants. It takes satellite imagery and ore characterization as input and generates a preliminary plant design, including a flowsheet, equipment list, and cost estimates.

## Project Structure

-   `backend/`: Contains the Node.js/Express backend server, database configuration, and calculation engine.
-   `frontend/`: Contains the React frontend application.

## How to Run

### Prerequisites

-   Node.js and npm

### 1. Install Dependencies

```bash
npm install
```

### 2. Run the Backend Server

```bash
npm run server
```

The backend server will start on `http://localhost:3001`.

### 3. Run the Frontend Client

In a separate terminal, run:

```bash
npm run client
```

The frontend development server will start on `http://localhost:3000`.

## Assumptions Log

-   **Fallback Heuristics**: When user inputs (e.g., Bond Work Index, Abrasion Index) are missing, the calculation engine uses conservative, industry-standard defaults based on Mular & Bappu's "Mineral Processing Plant Design."
-   **Cost Estimation**: CAPEX/OPEX figures are order-of-magnitude estimates (+/- 30-50%) and are not substitutes for detailed engineering studies or vendor quotes.
-   **3D Massing**: Generated 3D models are simple block representations for spatial visualization, not detailed equipment models.
-   **Georeferencing**: Assumes uploaded images have basic geodata or user provides it.
