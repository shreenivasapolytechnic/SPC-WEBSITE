# Shreenivasa Polytechnic College Website

Official full-stack website for Shreenivasa Polytechnic College. The repository is organized as a separate React frontend and Express backend.

## Structure

```text
project-root/
+-- backend/              # Express API, MongoDB models, routes, controllers, services
+-- frontend/             # React + Vite website and admin dashboard
+-- README.md
+-- .gitignore
```

## Tech Stack

Frontend:

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui and Radix UI
- React Router
- TanStack Query
- Axios
- Vitest
- Playwright config

Backend:

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT authentication
- Cloudinary media uploads
- Multer
- Morgan

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB connection string
- Cloudinary account credentials

## Environment Setup

Copy the example files and fill in real local values:

```bash
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env
```

Never commit real `.env` files. They are ignored by Git.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Default frontend URL:

```text
http://localhost:8080
```

Frontend scripts:

```bash
npm run dev
npm run build
npm run build:dev
npm run preview
npm run lint
npm run test
npm run test:watch
```

## Backend

```bash
cd backend
npm install
npm run dev
```

Default API URL:

```text
http://localhost:5000/api
```

Backend scripts:

```bash
npm run dev
npm start
npm run seed:admin
```

To seed an admin user, set these values in `backend/.env` first:

```env
ADMIN_NAME=Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change_this_password
```

## API Routes

Base path:

```text
/api
```

Route groups:

- `/health`
- `/auth`
- `/faculty`
- `/gallery`
- `/news-events`
- `/notices`
- `/placements`
- `/student-life`

## Verification

Run these before committing:

```bash
cd frontend
npm run lint
npm run test
npm run build
```

```bash
cd backend
node --check server.js
npm start
```

## GitHub Setup Commands

From the project root:

```bash
git init
git remote add origin https://github.com/shreenivasapolytechnic/SPC-WEBSITE.git
git branch -M main
git add .
git commit -m "Organize full-stack project structure"
git push -u origin main
```

If the remote already exists:

```bash
git remote set-url origin https://github.com/shreenivasapolytechnic/SPC-WEBSITE.git
git push -u origin main
```

## Deployment Notes

- Set `frontend/.env` value `VITE_API_BASE_URL` to the deployed backend API URL.
- Set all backend environment variables on the backend hosting platform.
- Use a strong production `JWT_SECRET`.
- Keep `node_modules`, build output, logs, and `.env` files out of Git.
- Make sure MongoDB network access allows the deployed backend.
- Make sure Cloudinary credentials are configured in the backend environment.
