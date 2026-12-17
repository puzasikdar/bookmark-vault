cat > README.md <<'EOF'

# Bookmark Vault

A full-stack bookmark manager built with React and Django REST Framework.

Save your favourite websites, view them later, edit their details, or delete bookmarks you no longer need.

## Features

- Add bookmarks with a title, URL and description.
- View all saved bookmarks.
- Edit existing bookmarks.
- Delete bookmarks.
- Open saved websites directly from the app.

## Tech Stack

- Frontend: React, JavaScript, Vite, Axios
- Backend: Python, Django, Django REST Framework
- Database: SQLite

## Project Structure

```text
bookmark-vault/
├── api/
├── backend/
├── frontend/
│   └── src/
├── manage.py
├── package.json
└── README.md
```

Running the Project Locally

1. Clone the repository

git clone https://github.com/puzasikdar/bookmark-vault.git
cd bookmark-vault

2. Set up the backend

python3 -m venv venv
source venv/bin/activate
pip install django djangorestframework django-cors-headers
python manage.py migrate
python manage.py runserver

The backend runs at http://127.0.0.1:8000/.

3. Set up the frontend

Open a second terminal:

cd bookmark-vault/frontend
npm install
npm run dev

Open the frontend URL shown in the terminal (usually http://localhost:5173/).

API Endpoints

Method

Endpoint

Description

GET

/api/bookmarks/

Retrieve bookmarks

POST

/api/bookmarks/

Create a bookmark

PUT

/api/bookmarks/<id>/

Update a bookmark

DELETE

/api/bookmarks/<id>/

Delete a bookmark

Notes

This project is configured for local development. The frontend and backend must both be running to use the application.

## Screenshots

![Bookmark Vault](bookmark-vault.png)
