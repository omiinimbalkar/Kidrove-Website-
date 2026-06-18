# Submission Note

## My Approach

I built this as a full-stack application with React + TypeScript + Tailwind CSS on the frontend and Express + TypeScript + MongoDB on the backend. For the UI, I took cues from Kidrove's playful, child-focused brand — using a bold navy hero, warm orange CTAs, rounded cards, and floating emoji decorations that feel energetic but not overwhelming for parents evaluating the workshop. The component structure follows a clean single-responsibility pattern: each section (Hero, Details, Outcomes, FAQ, Form, Footer) is its own isolated component. The Express API uses express-validator for robust server-side validation and degrades gracefully when MongoDB isn't configured.

## Improvements Given More Time

I would add: (1) a Razorpay/Stripe payment integration so enrollment can be completed end-to-end; (2) an admin dashboard to view and export enquiries; (3) email confirmation via Nodemailer or Resend on successful enquiry; (4) animated scroll-triggered reveal transitions using Framer Motion; and (5) a full test suite (Vitest for frontend, Jest + Supertest for the API). I'd also consider adding a multi-step form to collect more detailed information while keeping the experience lightweight.
