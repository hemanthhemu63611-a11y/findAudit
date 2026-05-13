# Audit Finding Tracker

Simple full-stack app for student project: Audit Finding Tracker.

Stack

- Frontend: React + Vite + Tailwind
- Backend: Spring Boot (Java) + JPA + JWT
- Database: Supabase (Postgres)
- AI: Flask service (Groq LLaMA)

Quick setup

1. Setup Supabase Postgres and get connection URL, username, password.
2. Backend: configure env vars and run.

You can copy `backend/.env.example` and keep your values there for reference, but Spring Boot in this project reads OS environment variables.

PowerShell example:

```powershell
cd backend
$env:SPRING_DATASOURCE_URL="jdbc:postgresql://db.your-project-ref.supabase.co:5432/postgres?sslmode=require"
$env:SPRING_DATASOURCE_USERNAME="postgres"
$env:SPRING_DATASOURCE_PASSWORD="your_supabase_db_password"
$env:JWT_SECRET="change_this_to_a_long_random_secret_key"
mvn spring-boot:run
```

```bash
mvn -f backend/pom.xml spring-boot:run
```

Env vars (backend):

- SPRING_DATASOURCE_URL
- SPRING_DATASOURCE_USERNAME
- SPRING_DATASOURCE_PASSWORD
- JWT_SECRET

3. Frontend:

```bash
cd frontend
npm install
npm run dev
```

4. AI service:

```bash
cd ai-service
python -m venv venv
venv\Scripts\activate    # Windows
pip install -r requirements.txt
set GROQ_API_KEY=your_groq_api_key   # optional
python app.py
```

Notes

- Files uploaded are stored locally in `backend/uploads/`.
- AI integration requires `GROQ_API_KEY` set in `ai-service` environment.

Project layout

- backend/ (Spring Boot)
- frontend/ (React + Vite)
- ai-service/ (Flask)
- sql/ (schema and sample data)
