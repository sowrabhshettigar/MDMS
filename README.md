# MDMS – Frontend

The frontend of **MDMS (Meter Data Management System)** is a web application for electricity consumers, zone administrators and enterprise administrators.

It provides role-specific dashboards and pages to view meter consumption, readings, bills, payments, alerts and reports, while allowing administrators to manage the users, meters and zones under their responsibility.

## Tech Stack

- React.js
- TypeScript
- Tailwind CSS
- Redux Toolkit
- React Router
- Axios
- REST API integration with the Spring Boot backend

## Main User Roles

- **Consumer:** Views personal meter data, consumption, bills, payments and alerts.
- **Zone Admin:** Manages customers and meters within an assigned zone, and views zone reports and alerts.
- **Enterprise Admin:** Manages zones and monitors users, meters, reports and activity across the organisation.

## Project Structure

The frontend follows a feature-based structure to keep role-specific functionality organised and shared UI reusable.

```text
src/
├── app/                 # Application setup and route configuration
├── features/
│   ├── auth/            # Login, session and authentication
│   ├── end-user/        # Consumer pages and functionality
│   ├── zone/            # Zone administration features
│   └── enterprise/      # Enterprise administration features
├── shared/
│   ├── components/      # Reusable UI components
│   ├── layout/          # Shared header, sidebar and layouts
│   ├── routes/          # Route guards and route helpers
│   └── theme/           # Theme-related functionality
├── services/            # Shared API client and HTTP configuration
├── store/               # Redux Toolkit store and state
└── ...
```

Feature folders can contain their own `components`, `pages`, `services` and `types`.

## Getting Started

```bash
npm install
npm run dev
```

Configure the backend API base URL in the project's environment/configuration file before running the application.

## Backend

The frontend communicates with the **MDMS Spring Boot REST API**. PostgreSQL is accessed through the backend; the frontend does not connect directly to the database.

---

MDMS – Meter Data Management System
