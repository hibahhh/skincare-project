# Skincare Backend
Simple Express backend for the Skincare project.

## Features
- Express.js server
- Middleware: CORS, express.json(), morgan logging, JWT auth middleware
- Endpoints:
  - GET /api/products  -> public product list
  - POST /api/auth/login -> returns JWT token
  - GET /api/profile -> protected (requires Authorization: Bearer <token>)

## Run locally
1. `cd skincare-backend`
2. `npm install`
3. `npm start`  (or `npm run dev` if you have nodemon)

