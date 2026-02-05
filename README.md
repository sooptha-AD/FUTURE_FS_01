# MySite (Django) — Project Scaffold

This workspace contains a scaffolded Django project (`mysite`) and an initial app (`core`).

## Quick start
1. Activate virtual environment (PowerShell):
   - python -m venv .venv
   - Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process -Force
   - .\.venv\Scripts\Activate.ps1
2. Install dependencies (needs internet):
   - pip install --upgrade pip
   - pip install -r requirements.txt
3. Run migrations and start server:
   - python manage.py migrate
   - python manage.py runserver

Note: I attempted to install packages automatically but the system couldn't reach PyPI due to a network/DNS error. If you have offline wheels or want me to retry after network is available, tell me and I will proceed. 
