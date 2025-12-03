# Million Dollar Connection Program

A React + Vite website for the **Million Dollar Connection Program** with courses, landing/checkout pages, and per-course feedback.

## Features
- Home hero with program overview and stats
- Courses page with cards (price, duration, level, tags)
- Course detail landing pages with modules & outcomes
- Checkout page with lead capture form (placeholder for payments)
- Feedback page per course with localStorage persistence
- Responsive layout and sticky nav

## Routes
- `/` — Home
- `/courses` — Courses listing
- `/courses/:courseId` — Course detail
- `/courses/:courseId/buy` — Checkout (lead form)
- `/feedback` — Feedback with course selector
- `/courses/:courseId/feedback` — Feedback pre-filtered for a course

## Getting Started
```bash
npm install
npm run dev
```
Visit http://localhost:5173 (or the port shown in the terminal).

## Build & Preview
```bash
npm run build
npm run preview
```

## Feedback Storage
Feedback is stored in `localStorage` under the key `mdc_feedbacks_v1`.
