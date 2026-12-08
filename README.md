\# TaskFlow – Team Project Management Platform



A full-stack project management application designed to help teams organize projects, assign tasks, manage deadlines, and track progress through role-based access control.



\## Overview



TaskFlow provides a centralized workspace where administrators, project managers, and team members can collaborate and monitor project progress.



\## Technology Stack



\*\*Frontend\*\*

\- React

\- Vite

\- Tailwind CSS

\- Axios

\- React Router

\- Lucide React



\*\*Backend\*\*

\- Python

\- Django

\- Django REST Framework

\- JWT Authentication



\*\*Database\*\*

\- PostgreSQL



\*\*Testing and Tools\*\*

\- Pytest / Django REST Framework testing

\- Git and GitHub

\- Visual Studio Code



\## Features



\- JWT-based user authentication

\- Role-based access control

\- Admin, Manager, and Member roles

\- Project creation and management

\- Add team members to projects

\- Task creation and assignment

\- Task priorities: Low, Medium, High

\- Task statuses: To Do, In Progress, Completed

\- Due-date management

\- Paginated API responses

\- Permission-controlled task updates

\- Automatic access-token refresh

\- Responsive React dashboard



\## User Roles



| Role | Permissions |

|---|---|

| Admin | View and manage projects and tasks |

| Manager | Manage own projects and their tasks |

| Member | View joined projects and update assigned task statuses |



\## Project Structure



```text

TaskFlow/

├── backend/

│   ├── accounts/

│   ├── projects/

│   ├── tasks/

│   ├── config/

│   ├── manage.py

│   ├── requirements.txt

│   └── .env.example

│

├── frontend/

│   ├── src/

│   │   ├── services/

│   │   ├── App.jsx

│   │   └── index.css

│   ├── package.json

│   └── vite.config.js

│

├── .gitignore

└── README.md

```



\## Installation and Setup



\### 1. Clone the repository



```bash

git clone YOUR\_GITHUB\_REPOSITORY\_URL

cd TaskFlow

```



\### 2. Backend setup



Create and activate a virtual environment:



```powershell

cd backend

python -m venv venv

.\\venv\\Scripts\\Activate.ps1

```



Install dependencies:



```powershell

pip install -r requirements.txt

```



Create your local environment file:



```powershell

Copy-Item .env.example .env

```



Update `.env` with your own Django secret key and PostgreSQL credentials.



Create the PostgreSQL database named `taskflow\_db` before running migrations.



Run migrations:



```powershell

python manage.py migrate

```



Start the backend:



```powershell

python manage.py runserver

```



Backend URL: http://127.0.0.1:8000/



\### 3. Frontend setup



Open another terminal:



```powershell

cd frontend

npm install

npm run dev

```



Frontend URL: http://localhost:5173/



\## API Endpoints



| Method | Endpoint | Purpose |

|---|---|---|

| POST | `/api/auth/register/` | Register a user |

| POST | `/api/auth/login/` | Login |

| POST | `/api/auth/refresh/` | Refresh access token |

| GET | `/api/projects/` | List projects |

| POST | `/api/projects/` | Create project |

| POST | `/api/projects/{id}/members/` | Add project member |

| GET | `/api/tasks/` | List tasks |

| POST | `/api/tasks/` | Create task |

| PATCH | `/api/tasks/{id}/` | Update task |



Authenticated endpoints require a JWT access token.



\## Running Tests



From the backend directory:



```powershell

python manage.py test tasks

```



The current automated test suite covers task permissions and role-based access.



\## Production Build



From the frontend directory:



```powershell

npm run build

```



\## Security



\- Keep `.env` files private.

\- Never commit database passwords or Django secret keys.

\- Configure production environment variables before deployment.

\- Use HTTPS and secure production settings when deploying.



\## Future Improvements



\- Task search and filtering

\- Notifications and reminders

\- Project analytics and reporting

\- Team activity tracking

\- Production deployment

\- Improved automated test coverage



\## Author



Developed as a full-stack software engineering portfolio project.



\*\*Project:\*\* TaskFlow – Team Project Management Platform



\*\*Technologies:\*\* Django REST Framework, React, PostgreSQL, JWT



\---



\*Built to demonstrate full-stack development, REST API design, authentication, database integration, and role-based permissions.\*

