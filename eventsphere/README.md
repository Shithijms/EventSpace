# 🎓 EventSphere — Campus Event & Ticketing Deployment System

## Architecture Overview

```
Browser (Port 80)
       │
       ▼
┌─────────────┐
│    Nginx    │  ← Reverse Proxy (only public-facing service)
│  Container  │
└──────┬──────┘
       │
       ├──── / (all routes) ──────► ┌──────────────┐
       │                            │   Frontend   │  React SPA
       │                            │  Container   │  (port 80, internal)
       │                            └──────────────┘
       │
       └──── /api/* ─────────────► ┌──────────────┐
                                    │   Backend    │  Node.js + Express
                                    │  Container   │  (port 3000, internal)
                                    └──────┬───────┘
                                           │
                                           ▼
                                    ┌──────────────┐
                                    │   MongoDB    │  (port 27017, internal)
                                    │  Container   │
                                    └──────────────┘
```

## Port Strategy

| Service   | Internal Port | External | Why?                          |
|-----------|--------------|----------|-------------------------------|
| Nginx     | 80           | ✅ 80    | Only public entry point       |
| Frontend  | 80           | ❌       | Accessed via Nginx only       |
| Backend   | 3000         | ❌       | Accessed via Nginx /api proxy |
| MongoDB   | 27017        | ❌       | Internal DB, never public     |

## Quick Start

### 1. Clone and configure
```bash
git clone <your-repo>
cd eventsphere
cp .env.example .env   # Edit values!
```

### 2. Build and launch
```bash
docker compose up --build -d
```

### 3. Create your first admin account
```bash
curl -X POST http://localhost/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123","email":"admin@college.edu","setupKey":"my_setup_secret_2025"}'
```

### 4. Open the app
Visit: http://localhost

## Useful Commands

```bash
# View logs
docker compose logs -f

# View logs for a specific service
docker compose logs -f backend

# Stop everything
docker compose down

# Stop and remove volumes (wipe DB)
docker compose down -v

# Rebuild a single service
docker compose up --build backend -d

# Check container health
docker compose ps
```

## Firewall Rules (UFW example for Ubuntu)

```bash
sudo ufw allow 22/tcp    # SSH — keep open
sudo ufw allow 80/tcp    # HTTP (Nginx)
sudo ufw deny 3000/tcp   # Block backend direct access
sudo ufw deny 27017/tcp  # Block MongoDB direct access
sudo ufw enable
```

## Request Lifecycle

1. **User visits** `http://your-server/`
2. **Nginx** receives request on port 80
3. Nginx checks location block:
   - Path starts with `/api/` → proxied to **backend:3000**
   - All other paths → proxied to **frontend:80**
4. **Backend** processes API request → queries **MongoDB**
5. Response flows back: MongoDB → Backend → Nginx → Browser

## Serverful vs Serverless Comparison

| Aspect          | Serverful (This Project)     | Serverless (e.g. AWS Lambda)       |
|----------------|------------------------------|------------------------------------|
| Setup          | Manual server config         | No infrastructure management       |
| Scaling        | Manual or auto-scale groups  | Automatic, instant scaling         |
| Cost           | Fixed server cost            | Pay per invocation                 |
| Cold starts    | None (always running)        | Possible latency on first request  |
| Long tasks     | Supported natively           | Time-limited (max ~15 mins)        |
| State          | Persistent DB, sessions      | Stateless by design                |
| Best for       | Predictable workloads        | Sporadic / event-driven workloads  |
| Control        | Full OS/network control      | Limited to function scope          |

## Two User Roles

### 👤 Student Flow
1. Visit `http://localhost` → see all events
2. Click **Register →** on any event card
3. Fill in name, email, roll number → submit
4. Done! Seat count updates automatically

### 🔧 Admin Flow
1. Visit `http://localhost/admin/login`
2. Login with `admin / admin123`
3. Dashboard shows:
   - Stats: total events, active events, total registrations
   - Events table with seat fill bars
   - Click **👥 View List** on any event → see all registered students instantly
4. Click **+ Create New Event** to add events
5. Click **✏️ Edit** to modify existing events
6. Click **Deactivate** to close registrations for an event

## Seeding the Database

Run once after `docker compose up`:
```bash
docker compose exec backend node seed.js
```

This creates:
- 1 admin account (username: `admin`, password: `admin123`)
- 4 sample events across different categories
