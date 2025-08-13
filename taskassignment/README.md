# Marketing Dashboard

A modern, full-stack marketing dashboard for managing campaigns, tracking analytics, and handling user authentication. Built with React (frontend) and integrates with a RESTful backend API (Node.js/Express assumed).

---

## 🚀 Features
- **User Authentication:** Secure login and signup with JWT-based session management.
- **Protected Routes:** Only authenticated users can access dashboard, campaigns, and users pages.
- **Campaign Management:**
  - View all marketing campaigns from the backend (live data, no dummy data).
  - Create new campaigns via a user-friendly form (POSTs to API).
- **Analytics Dashboard:**
  - Real-time stats for total campaigns, impressions, clicks, and conversions.
- **User Management:**
  - View all registered users (fetched from backend/MySQL).
- **Responsive UI:**
  - Clean sidebar navigation, dashboard overview, and campaign listing.
  - Modern design with accessible, mobile-friendly layouts.

---

## 🛠️ Tech Stack
- **Frontend:** React, React Router v6, CSS (custom/inlined for components)
- **Backend:** REST API (Node.js/Express, MySQL assumed)
- **Authentication:** JWT tokens stored in localStorage

---

## 📦 Getting Started

### Prerequisites
- Node.js (v14+ recommended)
- npm (v6+)
- Backend API running at `http://localhost:4000` (see API section below)

### Installation
```bash
# Install dependencies
npm install

# Start the development server
npm start
```
The app will be available at [http://localhost:3000](http://localhost:3000).

---

## 🔗 API Integration

The frontend expects the following backend API endpoints:

- **Authentication**
  - `POST /api/auth/signup` — Register new users
  - `POST /api/auth/login` — Login users
- **Campaigns**
  - `GET /api/campaigns` — Fetch all campaigns (returns `{ data: [ ... ] }`)
  - `POST /api/campaigns` — Create a new campaign
  - `GET /api/campaigns/stats/total-campaigns`
  - `GET /api/campaigns/stats/total-impressions`
  - `GET /api/campaigns/stats/total-clicks`
  - `GET /api/campaigns/stats/total-conversions`
- **Users**
  - `GET /api/users` — Fetch all users (JWT required)

> **Note:** All protected endpoints require a valid JWT token in the `Authorization: Bearer <token>` header.

---

## 🖥️ Usage
- **Login/Signup:** Use the provided forms to create an account or log in.
- **Dashboard:** View analytics and campaign stats after login.
- **Campaigns:**
  - View all campaigns (live from API)
  - Add campaigns via the "Create Campaign" form
- **Users:**
  - View all users (accessible from sidebar)

---

## 📝 Customization & Tips
- To adjust API URLs, edit them in `src/App.js` and related component files.
- To change UI styles, modify `src/dashboard.css` and component CSS.
- Backend must support all required endpoints and return data in expected formats (see above).
- JWT tokens and user info are stored in localStorage for session persistence.

---

## 🤝 Contributing
Pull requests and issues are welcome! Please open an issue for major changes or feature requests.

---
