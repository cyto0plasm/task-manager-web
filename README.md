# 🗂️ Taskly — Task Management Web App

> A full-stack task management application built with **Laravel** and **Blade**

![Start](https://img.shields.io/badge/Start-01/10/2025-4CAF50?style=for-the-badge)
![End](https://img.shields.io/badge/End-25/01/2026-F44336?style=for-the-badge)

![Laravel](https://img.shields.io/badge/Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![Blade](https://img.shields.io/badge/Blade-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

---

## Overview

A server-rendered task management application built entirely with **Laravel** and **Blade**. UI interactivity is handled with vanilla JavaScript — no frontend framework overhead. Users can manage tasks through structured list and calendar views, assign statuses, and sort and filter across projects.

---

## Key Features

- ✅ Full CRUD for tasks and projects
- 📋 List view with drag-to-sort (Sortable.js)
- 📅 Calendar view for date-based task planning
- 🔄 Task status assignment and updates
- 🔍 Sorting and filtering
- 🔐 Authentication with protected routes
- 🏗️ Service layer for centralized, reusable queries
- 🌐 Full SSR via Laravel + Blade
- ⚡ Lightweight JS for DOM interactions — no framework overhead

---

## Architecture

The app is fully **server-rendered** via Blade. JavaScript is used selectively for DOM interactions, drag-to-sort, and dynamic UI updates without a reactive framework.

### Request Lifecycle

```
User Action
  → Blade form / JS fetch
    → Laravel Auth + Middleware validates request
      → Controller delegates to Service layer
        → Eloquent queries MySQL
          → Blade view re-renders / JS updates DOM
```

### Project Structure

| Layer | Files |
|---|---|
| Models | `Task`, `Project` |
| Services | `TaskService`, `ProjectService` — centralized Eloquent queries |
| Controllers | `TaskController`, `ProjectController` — SSR Blade rendering |
| Views | Blade templates per entity |

---

## Authentication

Built on **Laravel Breeze** with custom UI:

- Custom login and registration pages
- Password reset via email
- Profile management (name, email, password)
- All task/project routes protected by auth middleware

---

## Deployment

Hosted on **Localhost**

