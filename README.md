AyVy (आय-व्यय) — Personal Finance & Expense Tracker

AyVy (Income & Expense) is a full-stack MERN web application for tracking personal income, categorizing daily expenses, and monitoring financial balances in real time. Built with stateless JWT authentication, containerized with Docker, and backed by MongoDB Atlas.

Tech Stack

• Frontend: React (Vite), Axios, CSS / Tailwind
• Backend: Node.js 20, Express.js, Mongoose
• Database: MongoDB / MongoDB Atlas
• Authentication: JSON Web Tokens (JWT) with Axios Interceptors & BCrypt password hashing
• Containerization & Hosting: Docker (node:20-alpine), Render (Backend), Vercel (Frontend)

Key Features

• Secure Authentication: User registration and login powered by stateless JWT tokens (Authorization: Bearer <token>).
• Automatic Session Handling: Global Axios request/response interceptors attach tokens automatically and handle 401 Unauthorized expirations cleanly.
• Income & Expense Management: Create, view, and track categorized financial transactions in real time.
• Dockerized Backend: Lightweight Alpine-based Docker container (backend/Dockerfile) for consistent, portable deployments across local and cloud environments.

Project Structure

Show Code
Download diagram SVG

Local Setup & Installation


1. Clone the Repository

bash
git clone https://github.com
cd ayvy
Use code with caution.

2. Configure & Run the Backend

1. Navigate to backend/ and create a .env file:env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
Use code with caution.
2. Install dependencies and start the server:bash
cd backend
npm install
npm start
Use code with caution.

3. Run the Frontend

1. Open a new terminal, navigate to frontend/, and install dependencies:bash
cd frontend
npm install
npm run dev
Use code with caution.
2. Open http://localhost:5173 in your browser.

Running Backend with Docker

Build and run the containerized Express API directly from the backend/ folder:
bash
cd backend
docker build -t expense-api .
docker run -d --name expense-backend -p 5000:5000 --env-file .env expense-api
Use code with caution.
Verify the server is healthy at http://localhost:5000/api/health.
