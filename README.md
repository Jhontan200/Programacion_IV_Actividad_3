# 🚀 Programacion_IV_Actividad_3: A Full-Stack Task Management Application

This project is a full-stack web application for managing tasks, built with React for the frontend and Node.js (Express) with a PostgreSQL database for the backend. It allows users to add new tasks with a title, description, and priority, and view all existing tasks.



## 🌟 Badges
| Build Status | Version | License |
|---|---|---||
| [![Build Status](https://img.shields.io/travis/com/Jhontan200/Programacion_IV_Actividad_3.svg?style=flat-square)](https://travis-ci.com/Jhontan200/Programacion_IV_Actividad_3) | [![Version](https://img.shields.io/npm/v/todo-list-backend.svg?style=flat-square)](https://www.npmjs.com/package/todo-list-backend) | [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT) |



## 📝 Table of Contents
- [About the Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Reference](#api-reference)
- [Contributing](#contributing)
- [License](#license)
- [Important Links](#important-links)
- [Footer](#footer)



## 💡 About the Project
Programacion_IV_Actividad_3 is a simple yet functional task management application. It provides a user interface to create and view tasks, with a backend API to handle data persistence in a PostgreSQL database. The project is structured into a separate frontend and backend, allowing for independent development and deployment.



## ✨ Features
- **Task Creation:** Add new tasks with a title, description, and priority (High, Medium, Low).
- **Task Listing:** View all created tasks in a clear and organized list.
- **Priority Levels:** Assign priority to tasks for better organization.
- **Data Persistence:** Tasks are stored in a PostgreSQL database.
- **Responsive Design:** Basic styling for a clean user interface.
- **Separate Frontend & Backend:** Developed as a full-stack application.



## 🛠️ Tech Stack
- **Frontend:**
  - React
  - React DOM
  - Axios (for API requests)
  - Vite (for build and development server)
  - HTML
- **Backend:**
  - Node.js
  - Express.js
  - PostgreSQL (via `pg` library)
  - CORS (for cross-origin requests)
  - Dotenv (for environment variables)
- **Language:**
  - JavaScript
  - JSON



## 📦 Installation
Follow these steps to set up the project locally:



### Prerequisites
- Node.js and npm (or yarn) installed.
- PostgreSQL installed and running, or a cloud-hosted PostgreSQL instance (like Neon).
- Create a `.env` file in the `backend` directory with your `DATABASE_URL`.



### Backend Setup
1. **Navigate to the backend directory:**
   ```bash
   cd backend
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure Environment Variables:**
   Create a `.env` file in the `backend` directory with the following content:
   ```dotenv
   DATABASE_URL=your_postgresql_connection_string
   PORT=3001
   ```
   *Example `DATABASE_URL` for Neon:* `postgres://user:password@host:port/database?sslmode=require`



### Frontend Setup
1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure API URL (if necessary):**
   The `frontend/src/App.jsx` file uses `http://localhost:3001/api/tasks` by default. If your backend runs on a different port or host, update this URL in `frontend/src/App.jsx`.



## ▶️ Usage
This application allows you to manage your tasks effectively. You can add new tasks and see them listed immediately.



### Running the Application
1. **Start the backend server:**
   Navigate to the `backend` directory in your terminal and run:
   ```bash
   node server.js
   ```
   The server will start on `http://localhost:3001` (or the port specified in your `.env` file).

2. **Start the frontend development server:**
   Navigate to the `frontend` directory in your terminal and run:
   ```bash
   npm run dev
   ```
   This will start the Vite development server, usually on `http://localhost:5173` (check your terminal output for the exact URL).



### How to Use
1. **Open the application** in your web browser using the frontend development server URL.
2. **Add a new task** by filling in the `Título` (Title), `Descripción` (Description), and selecting a `Prioridad` (Priority).
3. **Click 'Registrar Tarea'** to add the task to your list.
4. **View your tasks** listed below the form. The list is updated automatically when a new task is added.



## 📂 Project Structure
```
Programacion_IV_Actividad_3/
├── backend/
│   ├── node_modules/
│   ├── routes/
│   │   └── api.js
│   ├── .env             <-- Environment variables (add this file)
│   ├── db.js            <-- Database connection and table setup
│   ├── package.json     <-- Backend dependencies and main script
│   └── server.js        <-- Express server setup and API routes
│
└── frontend/
    ├── node_modules/
    ├── src/
    │   ├── App.jsx        <-- Main React component
    │   └── main.jsx       <-- React entry point
    ├── index.html       <-- HTML entry point for the React app
    ├── package.json     <-- Frontend dependencies and scripts
    └── vite.config.js   <-- Vite configuration (if present, not shown in analysis)
```



## 🌐 API Reference
The backend provides a RESTful API for managing tasks.



### Base URL
`http://localhost:3001/api` (adjust port if needed)



### Endpoints
#### `POST /tasks`

Creates a new task.

- **Request Body:**
  ```json
  {
    "title": "string",       // Required
    "description": "string", // Required
    "priority": "string"     // Required (e.g., 'Alta', 'Media', 'Baja')
  }
  ```
- **Success Response:** `201 Created` with the newly created task object.
  ```json
  {
    "id": 1,
    "title": "string",
    "description": "string",
    "priority": "string"
  }
  ```
- **Error Response:** `400 Bad Request` if input data is invalid.

#### `GET /tasks`

Retrieves a list of all tasks.

- **Success Response:** `200 OK` with an array of task objects.
  ```json
  [
    {
      "id": 1,
      "title": "string",
      "description": "string",
      "priority": "string"
    },
    // ... more tasks
  ]
  ```
- **Error Response:** `500 Internal Server Error` if there's an issue fetching tasks.



## 🤝 Contributing
Contributions are welcome! Please feel free to submit a Pull Request or open an issue.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request



## 📄 License
Distributed under the MIT License. See `LICENSE` for more information.



## 🔗 Important Links
- **Repository:** [Programacion_IV_Actividad_3](https://github.com/Jhontan200/Programacion_IV_Actividad_3)
- **Author Profile:** [Jhontan](https://github.com/Jhontan200)