📘 Todo Application – Full Stack Implementation
Overview

This project is a full-stack Todo Management System built with React and TypeScript on the client side and Node.js, Express, and TypeScript on the server side.
The application allows users to securely register, authenticate, and manage their tasks with full CRUD functionality. All backend errors are captured and stored in MongoDB for monitoring and debugging purposes.

This project was developed as part of a full-stack technical assessment and focuses on clean coding practices, modular architecture, and type-safe development across both frontend and backend.

✨ Key Features
Authentication

User registration
User login
JWT-based authentication
Forgot-password and reset-password support
Secured API endpoints for authenticated users

Todo Management

Add new todos
Update existing todos
Delete todos
Mark todos as completed or pending
Fetch a user's complete todo list

Automatic UI updates powered by React Query

✨Frontend

React + TypeScript
React Router for page navigation
Zustand for global state (authentication)
React Query for API integration and caching
React Hook Form with Zod validation
Organized and modular component structure
Responsive and clean interface

✨Backend

Express with TypeScript
MongoDB Atlas for persistence
Mongoose ODM
Centralized error handling
Dedicated MongoDB collection for backend error logs
Secure password hashing with bcrypt
Environment-based configuration using dotenv

📁 Project Structure
Backend
src/
 ├── controllers/
 ├── middleware/
 ├── models/
 ├── routes/
 ├── utils/
 └── index.ts

Frontend
src/
 ├── components/
 ├── pages/
 ├── hooks/
 ├── stores/
 ├── api.ts
 ├── router.tsx
 └── main.tsx

🛠️ Technologies Used

✨Frontend

React
TypeScript
React Router
Zustand
React Query
Axios
React Hook Form
Zod
Vite

✨Backend

Node.js
Express
TypeScript
Mongoose
JWT
bcrypt
dotenv

✨Database

MongoDB Atlas

🚀 Installation & Setup
1. Clone the Repository
git clone <repository-url>
cd todo-fullstack

🔧 Backend Setup
Navigate to backend
cd backend

Install dependencies
npm install

Create a .env file
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=4000
FRONTEND_URL=http://localhost:5173

Start the backend
npm run dev


Backend will be available at:
➡ http://localhost:4000

🖥️ Frontend Setup
Navigate to frontend
cd ../frontend

Install dependencies
npm install

Create a .env file
VITE_API_URL=http://localhost:4000/api

Start the frontend
npm run dev


Frontend will be available at:
➡ http://localhost:5173

🔐 Authentication Flow

User signs up or logs in
Server returns a JWT
Token is saved in Zustand with persistence
Axios interceptors attach the token to protected requests
Restricted routes are accessible only when authenticated

📜 Error Logging

All server-side errors are logged via a centralized middleware
Logs are stored in a dedicated MongoDB collection
Each entry includes timestamp, error message, and stack trace
Supports future debugging and system monitoring

📌 Assumptions

Users must be authenticated to access todo routes
JWT token is stored locally using Zustand persistence
Standard local development ports (4000 for backend, 5173 for frontend)
Password reset tokens are time-bound

🚀 Future Enhancements

UI/UX improvements
Dark mode
Categorization and labels for todos
Search and filter features
Activity timeline for changes
Multi-device sync
Mobile version using React Native

📄 License

This project is developed solely for assessment and demonstration purposes.