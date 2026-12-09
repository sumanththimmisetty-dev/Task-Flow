# TaskFlow - Project Management Platform

[![Demo](https://img.shields.io/badge/Demo-Online-brightgreen)](YOUR_VERCEL_URL)
[![Backend](https://img.shields.io/badge/Backend-Django%20REST%20API-blue)](https://docs.djangoproject.com/)
[![Frontend](https://img.shields.io/badge/Frontend-React%20%2B%20Tailwind-black)](https://reactjs.org/)

**A full-stack project management web application built for software development teams, featuring real-time task collaboration, Kanban boards, and role-based access control.**

## 🚀 Live Demo

**Demo Credentials:**
- **Username:** demo
- **MailId:** demo@taskflow.com
- **Password:** demo123
- **URL:** [Coming Soon - Deployed to Vercel](https://taskflow.vercel.app) *(Replace with your actual URL)*

## ✨ Features

### Project Management
- Create and manage projects with custom fields
- Add team members with role-based permissions
- Track project progress with real-time updates

### Task Management
- Kanban-style drag-and-drop board
- Task creation with priorities and deadlines
- Real-time status updates across all team members
- Task assignment and progress tracking

### Team Collaboration
- User authentication with JWT tokens
- Role-based access control (Admin, Manager, Member)
- Dark/light mode theme switching
- Responsive design for all devices

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 19, Tailwind CSS, Vite, Axios |
| **Backend** | Django 5.2, Django REST Framework, PostgreSQL |
| **Authentication** | JWT (djangorestframework-simplejwt) |
| **Deployment** | Vercel (Frontend), Render (Backend) |

## 📁 Project Structure

```
taskflow/
├── backend/                 # Django REST API
│   ├── accounts/           # User authentication
│   ├── projects/           # Project management
│   ├── tasks/              # Task management
│   └── config/             # Django settings
├── frontend/              # React SPA
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Main application pages
│   │   └── services/       # API integration
│   ├── index.html
│   └── vite.config.js
├── README.md
└── requirements.txt
```

## 🔧 Getting Started

### Prerequisites
- Python 3.11+
- Node.js 18+
- PostgreSQL 15+

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Linux/Mac
# .\venv\Scripts\activate  # Windows
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Environment Variables

Create a `.env` file in the root:

```
DEBUG=True
SECRET_KEY=your-secret-key
DATABASE_URL=postgres://user:password@localhost/dbname
```

## 🌐 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/login/` | POST | User login |
| `/api/auth/register/` | POST | User registration |
| `/api/projects/` | GET, POST | List/Create projects |
| `/api/projects/{id}/tasks/` | GET | List project tasks |
| `/api/tasks/` | GET, POST | List/Create tasks |
| `/api/tasks/{id}/` | PATCH | Update task |

## 🎯 Development Roadmap

- [x] User authentication
- [x] Project management
- [x] Task CRUD operations
- [x] Kanban board
- [ ] Calendar view
- [ ] File attachments
- [ ] Email notifications
- [ ] Advanced analytics

## 📊 Resume-Worthy Skills

This project demonstrates expertise in:
- Full-stack web development (Django + React)
- RESTful API design
- Role-based access control
- Real-time database operations
- Modern CSS frameworks (Tailwind CSS)
- CI/CD and deployment practices
- Database modeling and relationships

## 🤝 Contributing

This is a portfolio project. Feel free to fork and experiment!

## 📄 License

This project is for demonstration purposes.

---

** Made with ❤️ by SUMANTH **