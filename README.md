# Om Store - Minimal Full Stack E-Commerce (Local Development)

## What is included
- `backend/` - Node.js + Express API (connects to MySQL)
- `frontend/` - React (Create React App) minimal UI (no Tailwind)
- `database/schema.sql` - SQL to create & seed the database

## Quick start (local)
1. Import the database:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
2. Start backend:
   ```bash
   cd backend
   npm install
   # create a .env file or edit backend/.env
   npm start
   ```
3. Start frontend:
   ```bash
   cd frontend
   npm install
   npm start
   ```
4. Open http://localhost:3000 for frontend and backend runs at http://localhost:5000

## Notes
- The frontend expects the backend at `http://localhost:5000`.
- For production deployment, adapt environment variables and add proper build steps.
