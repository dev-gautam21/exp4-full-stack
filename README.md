# 🚀 Experiment 4 – React Portfolio Dashboard

This project is an **extension of Experiment 3** and demonstrates advanced React concepts:

- React Router (multi-page navigation)
- Context API (global state management)
- useReducer (structured state updates)
- useMemo (performance optimization)

The project is built as a **Portfolio + Favorites Analytics Dashboard**.

---

## 📌 Project Overview

This application allows users to:

- View portfolio information
- Explore projects
- Save projects to favorites
- Track favorites using an analytics dashboard
- Switch between light and dark themes

The goal of this experiment is to understand scalable React architecture.

---

## 🎯 Experiment 4 Features

### ✔ React Router (Multi-page Application)

Pages included:

- Home
- Projects
- Analytics Dashboard

---

### ✔ Context API (Global State)

Global state includes:

- Theme (light / dark)
- Favorite Projects list

---

### ✔ useReducer

Reducer actions implemented:

- `TOGGLE_THEME`
- `ADD_FAVORITE`
- `REMOVE_FAVORITE`

---

### ✔ useMemo

Used for:

- Filtering projects
- Analytics calculations
- Optimized rendering

---

## 🧱 Folder Structure

```bash
src/
│
├── components/
│   ├── Navbar.jsx
│   ├── CardComponent.jsx
│   └── ThemeToggle.jsx
│
├── context/
│   └── AppContext.jsx
│
├── reducer/
│   └── appReducer.js
│
├── pages/
│   ├── Home.jsx
│   ├── Projects.jsx
│   └── Analytics.jsx
│
├── App.jsx
├── main.jsx
└── index.css

