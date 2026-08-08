# TicketingMicroServicesFastAPIAngular

A full-stack **Ticketing System** built with an **Angular 20** frontend and four independent **FastAPI** microservices, each with its own PostgreSQL database, containerized with Docker Compose.

## Features

### Customer Experience

- **Registration & Login**: JWT-based authentication with role-based access control (`Admin`, `Agent`, `Customer`).
- **Ticket Submission**: Create tickets with title, description, priority and file attachments.
- **Live Updates**: Real-time ticket status changes and notifications.

### Administration & Management

- **Ticket Lifecycle**: Open → In Progress → Resolved → Closed → Canceled, with assignment to agents.
- **Agent Workflow**: Assign, update status and manage customer tickets.
- **Audit Logging**: Track who changed what and when across the system.
- **Admin Controls**: User management and ticket deletion.

### System Features

- File attachments stored on **Cloudinary**.
- Email notifications via **Brevo** and in-app notifications.
- Service-to-service communication over HTTP with a shared `X-Internal-Key`.

## Architecture

| Service                | Port | Database            | Docs URL                     |
|------------------------|------|---------------------|------------------------------|
| UsersMicroService      | 8001 | `UsersFA_DB`        | http://localhost:8001/api-docs |
| TicketsMicroService    | 8002 | `TicketsFA_DB`      | http://localhost:8002/api-docs |
| NotificationsMicroService | 8003 | `NotificationsFA_DB` | http://localhost:8003/api-docs |
| AuditLogsMicroService  | 8004 | `AuditlogsFA_DB`    | http://localhost:8004/api-docs |
| Angular Frontend       | 4200 | -                  | http://localhost:4200        |
| PostgreSQL             | 5432 | -                  | -                           |

## Technology Stack

### Backend (FastAPI)

- Python 3.11+, FastAPI, SQLAlchemy 2.0 (async) with `asyncpg`, Pydantic v2
- JWT auth (`python-jose`) + Passlib (`bcrypt`)
- Alembic migrations, one PostgreSQL database per service
- Storage: Cloudinary · Email: Brevo · HTTPX for inter-service calls

### Frontend (Angular)

- Angular 20 (Standalone Components), TypeScript 5.8, RxJS 7.8, CSS

### Infrastructure

- **Database per service** (no shared schema, no cross-service foreign keys)
- **Docker Compose** for orchestration: Postgres, DB init/seed, 4 API services, nginx + Angular
- Per-service **health checks** (`/health`) and Swagger docs at `/api-docs`

## Project Structure

```text
TicketingMicroServicesFastAPIAngular/
├── TicketingMicroServicesFastAPI/       # Backend (FastAPI)
│   ├── UsersMicroService/               # port 8001 · UsersFA_DB
│   ├── TicketsMicroService/             # port 8002 · TicketsFA_DB
│   ├── NotificationsMicroService/       # port 8003 · NotificationsFA_DB
│   ├── AuditLogsMicroService/           # port 8004 · AuditlogsFA_DB
│   ├── create_databases.py              # create all databases (local use)
│   ├── run_migrations.py                # run migrations + seed (local use)
│   ├── start_services.py                # run all services locally
│   └── Dockerfile                       # single image for all services
├── TicketingMicroServicesAngular/       # Frontend (Angular 20)
│   ├── src/
│   ├── nginx.conf                       # nginx config for production serve
│   └── Dockerfile                       # multi-stage build
├── docker-compose.yml                   # full stack orchestration
├── start.sh                             # build, start, open browser
└── README.md
```

Each backend service uses a layered architecture: **Routes → Controllers → Services → Repositories → Models** with its own `database.py`, Alembic migrations and `.env`.

## Getting Started

### Prerequisites

- **Docker** with Docker Compose v2 (or newer)
- (optional, for local dev) Node.js 20+, Python 3.11+, PostgreSQL

## Quick Start (Docker)

The easiest way to run the whole stack:

```bash
# Linux / macOS
./start.sh

# Windows (Git Bash / WSL)
bash start.sh

# Or manually
docker compose up -d --build
```

Wait for the services to become healthy, then open:

- **Frontend**: http://localhost:4200/
- **Users API**: http://localhost:8001/api-docs
- **Tickets API**: http://localhost:8002/api-docs
- **Notifications API**: http://localhost:8003/api-docs
- **AuditLogs API**: http://localhost:8004/api-docs

A one-shot Init service (via the `*-init` containers) also creates the four databases (`UsersFA_DB`, `TicketsFA_DB`, `NotificationsFA_DB`, `AuditlogsFA_DB`) and runs the Alembic migrations + seed data automatically on first start.

> **Note (Docker vs. local):** with Docker you do **not** run `start_services.py`, `create_databases.py` or `run_migrations.py` — the compose file handles DB creation and migrations itself. Those scripts are only for local development without Docker (see [Development Commands](#development-commands)).

### Default Credentials (backend seed)

| Role     | Username / Email                 | Password |
| -------- | -------------------------------- | -------- |
| Admin    | `luism.desarrollo` / `luism.desarrollo@gmail.com` | `123456` |
| Agent    | `LuismDev` / `morais.luism.dev@gmail.com`         | `123456` |
| Customer | `LuisM` / `morais.luism.net@gmail.com`            | `12345678` |

### Useful commands

```bash
docker compose ps              # status of all services
docker compose logs -f users-microservice   # stream logs of one service
docker compose down            # stop and remove containers
docker compose down -v         # also drop volumes (fresh DB)
```

## Development Commands

> These commands run each service directly on your machine **without Docker**. With Docker you can skip this section entirely.

### Backend (per service)

```bash
cd TicketingMicroServicesFastAPI/UsersMicroService
python -m venv .venv && source .venv/bin/activate   # Windows: .venv\Scripts\activate
pip install -r requirements.txt
uvicorn src.main:app --reload --port 8001
```

Or run all services with one command from `TicketingMicroServicesFastAPI`:

```bash
python create_databases.py   # create the 4 databases
python run_migrations.py     # migrate + seed
python start_services.py     # start all services and open docs
```

### Frontend

```bash
cd TicketingMicroServicesAngular
npm install
npm start        # dev server on http://localhost:4200
npm run build    # production build to dist/ticketing-angular
```

## Screenshots

### Backend (Swagger API Docs)

<kbd><img src="TicketingMicroServicesFastAPI/img/UsersMicroService.png" width="60%" height="90%" alt="UsersMicroService"></kbd>
<kbd><img src="TicketingMicroServicesFastAPI/img/TicketsMicroService.png" width="60%" height="90%" alt="TicketsMicroService"></kbd>
<kbd><img src="TicketingMicroServicesFastAPI/img/NotificationsMicroService.png" width="60%" height="90%" alt="NotificationsMicroService"></kbd>
<kbd><img src="TicketingMicroServicesFastAPI/img/AuditLogsMicroService.png" width="60%" height="90%" alt="AuditLogsMicroService"></kbd>

### Frontend

| | | |
| :---: | :---: | :---: |
| <kbd><img src="TicketingMicroServicesAngular/img/01.png" width="40%" height="90%" alt="TicketingAngular_01"></kbd> | <kbd><img src="TicketingMicroServicesAngular/img/02.png" width="40%" height="90%" alt="TicketingAngular_02"></kbd> | <kbd><img src="TicketingMicroServicesAngular/img/03.png" width="90%" height="90%" alt="TicketingAngular_03"></kbd> |
| <kbd><img src="TicketingMicroServicesAngular/img/04.png" width="90%" height="90%" alt="TicketingAngular_04"></kbd> | <kbd><img src="TicketingMicroServicesAngular/img/05.png" width="110%" height="90%" alt="TicketingAngular_05"></kbd> | <kbd><img src="TicketingMicroServicesAngular/img/06.png" width="110%" height="90%" alt="TicketingAngular_06"></kbd> |
| <kbd><img src="TicketingMicroServicesAngular/img/07.png" width="90%" height="90%" alt="TicketingAngular_07"></kbd> | <kbd><img src="TicketingMicroServicesAngular/img/08.png" width="90%" height="90%" alt="TicketingAngular_08"></kbd> | <kbd><img src="TicketingMicroServicesAngular/img/09.png" width="90%" height="90%" alt="TicketingAngular_09"></kbd> |
| <kbd><img src="TicketingMicroServicesAngular/img/10.png" width="90%" height="90%" alt="TicketingAngular_10"></kbd>

---

## Links

- [Frontend Documentation](./TicketingMicroServicesAngular/README.md)
- [Backend Documentation](./TicketingMicroServicesFastAPI/README.md)
- [DeepWiki Project Page](https://deepwiki.com/moraisLuismNet/TicketingMicroServicesFastAPIAngular)

---

Developed by [moraisLuismNet](https://github.com/moraisLuismNet)