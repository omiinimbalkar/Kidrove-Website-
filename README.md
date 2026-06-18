Kidrove AI & Robotics Summer Workshop 🤖
A responsive workshop landing page for Kidrove built with React + TypeScript + Tailwind CSS (frontend) and Express.js + TypeScript + MongoDB (backend).

🚀 Tech Stack
Frontend

React 18 + TypeScript
Tailwind CSS v3
Vite
Lucide React (icons)
React Hot Toast (notifications)

Backend

Node.js + Express.js + TypeScript
MongoDB + Mongoose
express-validator
dotenv, cors


📁 Project Structure
kidrove-workshop/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── WorkshopDetails.tsx
│   │   │   ├── LearningOutcomes.tsx
│   │   │   ├── FAQ.tsx
│   │   │   ├── RegistrationForm.tsx
│   │   │   └── Footer.tsx
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── package.json
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   └── Enquiry.ts
│   │   ├── routes/
│   │   │   └── enquiry.ts
│   │   └── index.ts
│   ├── .env.example
│   ├── tsconfig.json
│   └── package.json
├── README.md
└── SUBMISSION_NOTE.md

⚡ Getting Started
Prerequisites

Node.js v18+
npm v9+
MongoDB (local or Atlas) — optional, app works without it


Frontend Setup
bashcd frontend
npm install
npm run dev
Runs on http://localhost:5173
To build for production:
bashnpm run build

Backend Setup
bashcd backend
npm install
cp .env.example .env
Edit .env:
envPORT=5000
MONGO_URI=mongodb://localhost:27017/kidrove_workshop
CLIENT_ORIGIN=http://localhost:5173
Start the dev server:
bashnpm run dev
Runs on http://localhost:5000

Note: MongoDB is optional. If MONGO_URI is not set or the connection fails, the API still responds successfully — it just won't persist data.


🔌 API Reference
POST /api/enquiry
Submit a workshop registration enquiry.
Request Body (JSON):
FieldTypeRequiredDescriptionnamestring✅Parent/guardian full name (min 2 chars)emailstring✅Valid email addressphonestring✅10-digit Indian mobile numberchildAgestring✅One of: 8-10, 11-12, 13-14messagestring❌Optional message (max 500 chars)
Success Response — 201:
json{
  "success": true,
  "message": "Enquiry submitted successfully! We will contact you within 24 hours.",
  "data": {
    "id": "665f1a2b3c4d5e6f7a8b9c0d",
    "name": "Priya Sharma",
    "email": "priya@example.com"
  }
}
Validation Error — 422:
json{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "phone", "message": "Enter a valid 10-digit Indian mobile number" }
  ]
}

GET /api/health
Check server and database status.
Response:
json{
  "status": "ok",
  "timestamp": "2026-06-18T10:30:00.000Z",
  "db": "connected"
}

✅ Features

✅ Fully responsive — mobile, tablet, desktop
✅ TypeScript on frontend and backend
✅ Tailwind CSS with custom design tokens
✅ Client-side form validation with inline error messages
✅ Server-side validation with express-validator
✅ Loading states on form submission
✅ Success screen after form submit
✅ FAQ accordion
✅ Smooth scroll navigation
✅ MongoDB with graceful fallback
✅ Vite proxy configured for local API calls
