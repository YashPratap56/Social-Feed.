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

### Backend (Render)
1. **GitHub:** Push your `backend/` folder (or the whole repo) to GitHub.
2. **New Web Service:** Create a new Web Service on Render.
3. **Environment Variables:**
   - `MONGO_URI`: Your MongoDB Atlas connection string.
   - `JWT_SECRET`: A long random string.
   - `CLIENT_URL`: The URL of your Vercel frontend (after it's deployed).
4. **Build & Start:** 
   - Build Command: `npm install`
   - Start Command: `node server.js`

### Frontend (Vercel)
1. **GitHub:** Push your `frontend/` folder to GitHub.
2. **New Project:** Import your repository into Vercel.
3. **Framework Preset:** Vite.
4. **Environment Variables:**
   - `VITE_API_URL`: The URL of your Render backend (e.g., `https://social-feed-api.onrender.com`).
5. **Deploy:** Vercel will build and host your app.

---

> **Note on Images:** Since Render has an ephemeral file system, uploaded images will be cleared periodically. For a production-ready persistent storage, consider integrating Cloudinary or AWS S3.

## ✨ Features
- **Auth:** Signup / Login with JWT
- **Create Post:** Text, image (or both)
- **Public Feed:** Paginated, sortable (Recent / Most Liked / Most Commented)
- **Like:** Toggle like, instant UI update
- **Comment:** Add comments, expandable per post
- **Delete:** Delete your own posts
