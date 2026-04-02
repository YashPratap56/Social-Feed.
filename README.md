# SocialFeed — MERN Stack Social Media App

A full-stack social feed application inspired by the TaskPlanet Social page.

## 🚀 Tech Stack
- **Frontend:** React 18 + Vite + Material UI (MUI v5)
- **Backend:** Node.js + Express
- **Database:** MongoDB Atlas
- **Auth:** JWT (JSON Web Tokens)

## 📁 Project Structure
```
3W Assignment/
├── backend/      ← Express REST API
└── frontend/     ← React + Vite SPA
```

## ⚙️ Local Setup

### 1. Backend
```bash
cd backend
npm install

# Copy and fill in your values
cp .env.example .env
# MONGO_URI=mongodb+srv://...
# JWT_SECRET=your-secret-key
# PORT=5000

npm run dev       # http://localhost:5000
```

### 2. Frontend
```bash
cd frontend
npm install

# .env is pre-set to http://localhost:5000
npm run dev       # http://localhost:5173
```

## 🌐 Deployment
| Service | Platform |
|---------|----------|
| Frontend | Vercel / Netlify |
| Backend  | Render |
| Database | MongoDB Atlas |

> **For production:** update `frontend/.env` with your Render backend URL,  
> and set `CLIENT_URL` in `backend/.env` to your Vercel/Netlify URL.

## ✨ Features
- **Auth:** Signup / Login with JWT
- **Create Post:** Text, image (or both)
- **Public Feed:** Paginated, sortable (Recent / Most Liked / Most Commented)
- **Like:** Toggle like, instant UI update
- **Comment:** Add comments, expandable per post
- **Delete:** Delete your own posts
