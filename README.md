# Team Task Manager

A modern web application for managing team members, projects, and tasks.
This project was developed as a **group project** with a focus on task management, authentication, filtering, local data persistence, and a user-friendly interface.

## 🚀 Live Demo

🔗 **Vercel:** https://team-task-manager-dusky-one.vercel.app/

🔗 **GitHub:** https://github.com/ZahraJamshidii/team-task-manager

---

## 📌 Project Overview

**Team Task Manager** is a web-based application designed to help teams manage their projects and daily tasks efficiently.

Users can create and manage projects, assign tasks to team members, track task progress, filter and search tasks, and receive notifications for upcoming deadlines.

The application also includes authentication and protects application features for logged-in users.

---

## ✨ Features

### 👥 Team Member Management

* Add new team members
* Define member roles:

  * Manager
  * Regular Member
* Display the list of team members
* Assign tasks to specific team members
* Edit and manage member information

### 📁 Project Management

* Create new projects
* Add project information:

  * Title
  * Description
  * Creation date
* Display all projects
* Open individual projects
* Manage tasks associated with each project

### ✅ Task Management

Each task contains:

* Title
* Description
* Priority

  * Low
  * Medium
  * High
* Status

  * To Do
  * In Progress
  * Done
* Due Date
* Assigned Team Member
* Project

Task operations include:

* Add task
* Edit task
* Delete task
* Change task status
* Assign tasks to team members

### 🔎 Search & Filtering

Tasks can be searched and filtered based on:

* Task title
* Status
* Priority
* Assigned member
* Due date

### 🔐 Authentication

The application includes an authentication system with:

* User registration
* User login
* Protected application sections
* Active user information
* Logout functionality

Only authenticated users can access protected parts of the application.

### 💾 Local Data Persistence

Application data is stored locally in the browser.

The following data is persisted:

* Users
* Team members
* Projects
* Tasks

Data remains available after:

* Page refresh
* Closing and reopening the browser

### 🔔 Notifications & Reminders

The application provides notifications for tasks that are approaching their due date.

Users can receive reminders through UI notifications such as:

* Toast notifications
* Alerts
* Reminder messages

---

## 🖥️ Pages

The application includes separate pages for:

* Projects
* Project Tasks
* Team Members
* Authentication
* Login
* Register
* Task creation and editing
* Project creation and editing
* Member management

---

## 🛠️ Technologies

This project was built using:

* **React**
* **TypeScript**
* **React Router**
* **Vite**
* **HTML5**
* **CSS3**
* **LocalStorage**
* **Git**
* **GitHub**
* **Vercel**

---

## 🧠 React & TypeScript Concepts

This project was also developed to practice and demonstrate several important React and TypeScript concepts, including:

* Functional Components
* Props
* State Management
* `useState`
* `useEffect`
* `useContext`
* `useReducer`
* Context API
* Custom Hooks
* React Router
* Protected Routes
* TypeScript Interfaces
* Type Aliases
* Union Types
* Type-safe Components
* Modular Project Structure

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── members/
│   ├── projects/
│   ├── tasks/
│   └── ...
│
├── context/
│   ├── AppContext.tsx
│   ├── reducer.ts
│   └── types.ts
│
├── hooks/
│
├── pages/
│   ├── Login/
│   ├── Register/
│   ├── Members/
│   ├── Projects/
│   ├── Tasks/
│   └── ...
│
├── types/
│   ├── member.ts
│   ├── project.ts
│   ├── task.ts
│   └── index.ts
│
├── routes/
│
├── App.tsx
└── main.tsx
```

---

## ⚙️ Installation & Setup

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd team-task-manager
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## 📦 Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 🌐 Deployment

The application is deployed using **Vercel**.

### Live Demo

https://team-task-manager-dusky-one.vercel.app/

---

## 👩‍💻 Project Type

**Group Project**

This project was developed collaboratively, with different stages of the application being implemented by team members.

---

## 🎯 Project Goals

The main goals of this project were:

* Practice React and TypeScript
* Build a real-world application
* Work with global state management
* Implement authentication
* Manage complex application state
* Practice reusable and modular components
* Implement CRUD operations
* Work with browser local storage
* Implement search and filtering
* Create a responsive and user-friendly interface
* Deploy a production-ready application

---

## 📄 License

This project was created for educational and portfolio purposes.

```
```
