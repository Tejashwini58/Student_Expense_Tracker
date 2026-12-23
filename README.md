# ExpenseTrack — Student Expense and Budget Management System

A beginner-friendly MERN-style application using MongoDB, Express, React and Node.js. It includes registration/login, session-based authentication, expense management, monthly budgets, dashboard summaries, reports and a basic profile page.

## Requirements
- Node.js and npm
- MongoDB Community Server running locally, or a MongoDB connection URI

## 1. Configure and start the backend
Open Command Prompt in the `backend` folder:

```bash
npm install
```

Copy `.env.example` to `.env`, then edit `.env` if needed. Example local configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/student_expense_db
SESSION_SECRET=replace_this_with_a_long_random_secret
```

Start the backend:

```bash
npm run dev
```

Expected messages include `MongoDB Connected Successfully!` and `Server running on port 5000`.

## 2. Start the frontend
Open a second Command Prompt in the `frontend` folder:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173/`).

## 3. Use the application
1. Register an account from the login screen.
2. Log in using that account.
3. Add expenses under **Expenses**.
4. Set a monthly spending limit under **Budget**.
5. Review totals and category spending under **Dashboard** and **Reports**.
6. View account details under **Profile**.

## API routes
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `GET /api/auth/profile`
- `POST /api/expenses/add`, `GET /api/expenses`, `PUT /api/expenses/:id`, `DELETE /api/expenses/:id`
- `POST /api/budgets/set`, `GET /api/budgets/:month/:year`
- `GET /api/dashboard/summary?month=12&year=2026`

## Notes
- The backend uses cookie-based Express sessions and Passport Local authentication.
- Do not commit your real `.env` file or share your session secret.
- The included `.env.example` is a template. Create your own `.env` before running the backend.
- This ZIP is a reconstructed, complete source version based on the project details discussed in chat. Compare it with your local project before replacing any existing files.
