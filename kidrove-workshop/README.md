# Kidrove AI & Robotics Summer Workshop

A responsive landing page for Kidrove's AI & Robotics Summer Workshop, built with React + TypeScript + Tailwind CSS (frontend) and Express.js + TypeScript + MongoDB (backend).

## 🚀 Tech Stack

- **Frontend:** React 18, TypeScript, Tailwind CSS v3, Vite, Lucide Icons, React Hot Toast
- **Backend:** Node.js, Express.js, TypeScript, MongoDB (Mongoose), express-validator

## 📁 Project Structure

```
kidrove-workshop/
├── frontend/          # React + Vite app
│   └── src/
│       ├── components/
│       │   ├── Navbar.tsx
│       │   ├── Hero.tsx
│       │   ├── WorkshopDetails.tsx
│       │   ├── LearningOutcomes.tsx
│       │   ├── FAQ.tsx
│       │   ├── RegistrationForm.tsx
│       │   └── Footer.tsx
│       └── App.tsx
└── backend/           # Express.js API
    └── src/
        ├── models/Enquiry.ts
        ├── routes/enquiry.ts
        └── index.ts
```

## ⚡ Getting Started

### Frontend
```bash
cd frontend
npm install
npm run dev
# Opens on http://localhost:5173
```

### Backend
```bash
cd backend
npm install
cp .env.example .env   # Add your MongoDB URI
npm run dev
# Runs on http://localhost:5000
```

> **Note:** The backend works without MongoDB — it will log a warning and still return 201 responses (graceful degradation).

## 🔌 API Endpoint

### `POST /api/enquiry`

**Request body:**
```json
{
  "name": "Priya Sharma",
  "email": "priya@example.com",
  "phone": "9876543210",
  "childAge": "8-10",
  "message": "Optional message"
}
```

**Success response (201):**
```json
{
  "success": true,
  "message": "Enquiry submitted successfully!",
  "data": { "id": "...", "name": "Priya Sharma", "email": "priya@example.com" }
}
```

**Validation error (422):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [{ "field": "phone", "message": "Enter a valid 10-digit Indian mobile number" }]
}
```

### `GET /api/health`
Returns server + DB connection status.

## ✅ Features

- Fully responsive — mobile, tablet, desktop
- TypeScript throughout (frontend + backend)
- Tailwind CSS with custom design tokens
- Form validation with user-friendly error messages
- Loading states on form submission
- FAQ accordion
- Smooth scroll navigation
- Floating animations
- MongoDB integration (optional, graceful fallback)

## 🔮 Improvements Given More Time

See the note in the submission.
