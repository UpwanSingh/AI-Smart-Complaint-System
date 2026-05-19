# AI-Based Smart Complaint Management System

> **Course**: AI Driven Full Stack Development (AI308B)  
> **B.Tech 4th Semester | ESE Examination 2025-26**

## 📋 Project Overview

A MERN Stack application that allows users to register complaints online. The system uses **AI APIs (OpenRouter)** to classify complaint priority, generate automated responses, and recommend the concerned department.

## 🚀 Features

- ✅ **Complaint Registration** — Submit complaints with name, email, title, description, category, location
- ✅ **Complaint Tracking** — View, filter by category, search by location, update status
- ✅ **AI-Based Analysis** — Priority detection, department recommendation, summary, auto-response
- ✅ **JWT Authentication** — Secure signup/login with bcrypt password hashing
- ✅ **Protected Routes** — Token-based route protection
- ✅ **Deployed on Render** — Frontend + Backend + MongoDB Atlas

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React.js (Vite) |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose) |
| AI | OpenRouter API (DeepSeek) |
| Auth | JWT + bcrypt |
| Deployment | Render |

## 📁 Folder Structure

```
AIFSD_ESE/
├── client/                  # React Frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── context/         # Auth context
│   │   ├── pages/           # Page components
│   │   ├── services/        # API service
│   │   ├── App.jsx          # Main app
│   │   └── App.css          # Styles
│   └── package.json
├── server/                  # Express Backend
│   ├── config/              # DB configuration
│   ├── controllers/         # Business logic
│   ├── middleware/           # Auth, validation, error handling
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API routes
│   ├── server.js            # Entry point
│   └── package.json
├── README.md
└── .gitignore
```

## 🔗 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user |

### Complaints
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/complaints` | Add complaint |
| GET | `/api/complaints` | Get all complaints |
| GET | `/api/complaints/:id` | Get single complaint |
| PUT | `/api/complaints/:id` | Update status |
| DELETE | `/api/complaints/:id` | Delete complaint |
| GET | `/api/complaints/search?location=` | Search by location |

### AI
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/analyze` | AI complaint analyzer |

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- OpenRouter API key

### Backend Setup
```bash
cd server
npm install
# Create .env with MONGODB_URI, JWT_SECRET, OPENROUTER_API_KEY
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

## 👤 Author

**Upwan Singh** — B.Tech 4th Semester (AIML)

## 📜 License

This project is for educational purposes — ESE Examination 2025-26.
