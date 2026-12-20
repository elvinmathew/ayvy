SpendWise - React + MongoDB + JWT

A full-stack MERN personal expense and income tracker with JWT authentication, MongoDB aggregation, server-side pagination, and input sanitization.

1. MongoDB

Start MongoDB Community Server. In Compass connect to:
mongodb://127.0.0.1:27017
The expense_tracker database (users and transactions collections) is created automatically after data is saved.

2. Backend

bash
cd backend
npm install
Use code with caution.
Ensure backend/.env is configured (and replace JWT_SECRET with a strong random string):
env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/expense_tracker
JWT_SECRET=change_this_to_a_long_random_secret
Use code with caution.
Then start the API server:
bash
npm run dev
Use code with caution.
Backend: http://localhost:5000

3. Frontend

Open another terminal:
bash
cd frontend
npm install
npm run dev
Use code with caution.
Frontend: http://localhost:5173

JWT Flow

Register/Login -> backend hashes password (bcryptjs) and returns a 7-day JWT -> React stores it in localStorage -> Axios request interceptor sends Authorization: Bearer <token> -> auth middleware verifies it -> transaction queries are restricted to req.user.id -> Axios response interceptor clears storage and redirects to /login on 401.

API Endpoints


Public Routes

• GET /api/health — Server and database health check.
• POST /api/auth/register — Register a new user (name, email, password) and return a JWT.
• POST /api/auth/login — Authenticate user (email, password) and return a JWT.

Protected Transaction Routes (Authorization: Bearer <token>)

• GET /api/transactions/summary — Uses a MongoDB aggregation pipeline ($match by user ID, $group by transaction type) to return { income, expense, balance }.
• GET /api/transactions — Returns paginated transactions for the logged-in user ({ transactions, page, totalPages, total }).
	• Query Parameters:
		• page (default: 1) — Page number to fetch.
		• limit (default: 5) — Number of records per page.
		• type (default: "all") — Filter by "all", "income", or "expense".
		• q (default: "") — Case-insensitive search across category and description (sanitized against regex injection).
• GET /api/transactions/:id — Fetch a single transaction owned by the user.
• POST /api/transactions — Create a new income or expense record.
• PUT /api/transactions/:id — Update an existing transaction.
• DELETE /api/transactions/:id — Delete a transaction.