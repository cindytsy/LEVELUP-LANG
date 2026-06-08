# Architecture Design

## Overview

LEVELUP LANG uses a MERN-style architecture:

- React frontend for user interface
- Express backend for REST API
- MongoDB database for persistent data
- JWT authentication for protected routes

## Main Modules

### Frontend Modules

- `components/`: reusable UI pieces
- `pages/`: route-level page components
- `context/AuthContext.jsx`: global authentication state
- `services/api.js`: Axios configuration and API request helpers
- `data/examOptions.js`: frontend option data

### Backend Modules

- `models/`: database schemas
- `routes/`: API endpoints
- `controllers/`: route logic
- `middleware/`: authentication and error handling
- `utils/`: helper functions for token generation, plan generation, and quiz scoring

## Design Principles

- Separation of concerns
- Reusable components
- Protected API routes
- Environment variables for secrets
- Centralized error handling
- Testable utility functions
