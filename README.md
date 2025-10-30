# ⚡ Meter Data Management System (MDMS) – Frontend

The Meter Data Management System (MDMS) frontend is a React-based application to manage and visualize electricity meter data across multiple roles: End Users, Zone Administrators, and Enterprise Admins.  
Built with React, Redux, Tailwind CSS, and modern JavaScript.

---

## 🚀 Features

- 🔐 Role-based authentication (End User, Zone Admin, Enterprise Admin)
- 📊 Interactive dashboards for consumption analytics
- 📈 Real-time charts (Recharts)
- ⚙️ Custom hooks & reusable components
- 🌐 API integration (Node + Express backend)
- 🧠 Global state management with Redux
- 🎨 Responsive UI with Tailwind CSS
- 🔔 Alerts and notifications
- 🌍 Localization-ready (React i18next setup)
- 🧾 Logging & error handling

---

## 🧩 Tech Stack

- React.js – UI library
- Redux – State management
- Tailwind CSS – Styling
- JavaScript (ES6+) – Logic & functionality
- Axios – API communication
- Recharts – Data visualization
- React Router – Routing/navigation
- Vite – Development build tool

---

## 📁 Folder Structure (src/)

```
src/
├─ assets/         # images, icons
├─ components/     # reusable UI components
│  ├─ ui/      # buttons, modals, loaders
│  └─ layout/      # navbar, sidebar
├─ contexts/       # global contexts (optional)
├─ hooks/          # custom React hooks
├─ pages/          # pages grouped by user role
│  ├─ auth/        # Login, Register
│  ├─ endUser/     # End user dashboards
│  ├─ zoneUser/    # Zone admin pages
│  └─ enterprise/  # Enterprise admin pages
├─ services/       # API calls and configs
├─ store/          # Redux slices and store setup
├─ utils/          # helper functions
├─ App.jsx
└─ main.jsx
```

---

## ⚙️ Installation & Setup

1. Clone the repository

```bash
git clone https://github.com/<your-username>/mdms.git
cd mdms
```

2. Install dependencies

```bash
npm install
```

3. Run the development server

```bash
npm run dev
```

4. Build for production

```bash
npm run build
```

---

## 🌐 Environment Variables

Create a `.env` file in the project root (example for Vite):

```
VITE_API_URL=http://localhost:5000/api
```

Update this URL to point to your backend deployment in production.

---

## 🧠 Redux Setup

Store configuration is located at:

```
src/store/store.js
src/store/slices/
```

Use slices to manage authentication, user roles, meter data, and other global state.

---

## 🧪 Testing

Run tests:

```bash
npm run test
```

---

## 🚀 Deployment

Recommended hosts:

- Vercel
- Netlify
- Render
- GitHub Pages

Ensure the environment variable (VITE_API_URL) points to the deployed backend.

---

## 👨‍💻 Author

Sowrabh Shettigar  
Email: sowrabhshettigar114@gmail.com  
GitHub: https://github.com/sowrabhshettigar

---
