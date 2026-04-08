# Procheck

Sistema de gestión empresarial desarrollado para **Bartolomé Consultores**. Una aplicación web completa para la gestión de checklists, listas, entradas y panel de control administrativo.

## Features

- **Sistema de autenticación completo** - Login con credenciales locales, Google OAuth y JWT
- **Gestión de checklists** - Crear, editar y organizar checklists personalizados
- **Listas de tareas** - Gestión eficiente de listas con arrastrar y soltar
- **Panel de control** - Dashboard con métricas y estadísticas en tiempo real
- **Gestión de entradas** - Sistema de registro y seguimiento de entradas
- **Búsqueda avanzada** - Motor de búsqueda integrado en toda la aplicación
- **Gestión de usuarios** - Panel administrativo para administrar usuarios
- **Diseño responsive** - Interfaz adaptativa para desktop y móvil
- **Internacionalización** - Soporte multi-idioma con archivos de lokalización

## Tech Stack

| Category | Technology |
|----------|------------|
| **Backend** | NestJS 11 (Node.js framework) |
| **Frontend** | Angular 19 |
| **Database** | MySQL con Prisma ORM |
| **Auth** | JWT + Passport.js (Google OAuth) |
| **UI Components** | Angular Material |
| **Styling** | Tailwind CSS + Bootstrap |
| **Testing** | Jest (backend), Karma (frontend) |
| **Deployment** | Vercel (frontend) |

## Project Structure

```
Procheck/
├── back/                          # NestJS Backend API
│   ├── src/
│   │   ├── auth/                 # Authentication module
│   │   ├── checklist/            # Checklists management
│   │   ├── dashboard/            # Dashboard & metrics
│   │   ├── entities/             # Database entities
│   │   ├── entradas/             # Entries management
│   │   ├── listas/               # Lists management
│   │   ├── search/               # Search functionality
│   │   ├── user/                 # User management
│   │   ├── libs/                 # Shared libraries
│   │   └── utils/                # Utilities
│   ├── prisma/                   # Database schema
│   └── package.json
│
├── checklists-application/        # Angular Frontend
│   ├── src/
│   │   ├── app/                  # Angular modules & components
│   │   ├── assets/               # Static assets
│   │   └── environments/         # Environment configs
│   ├── vercel.json               # Vercel deployment config
│   └── package.json
│
└── locales_application/           # i18n files
```

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recomendado) o npm
- MySQL 8+
- Git

### Backend Setup

```bash
# Navigate to backend
cd back

# Install dependencies
pnpm install

# Configure environment
cp .env.example .env
# Edit .env with your database and JWT secrets

# Run database migrations
pnpm prisma migrate dev

# Start development server
pnpm run start:dev
```

El backend estará disponible en `http://localhost:3000`

### Frontend Setup

```bash
# Navigate to frontend (new terminal)
cd checklists-application

# Install dependencies
pnpm install

# Start development server
pnpm start
```

El frontend estará disponible en `http://localhost:4200`

### Environment Variables (Backend)

```env
# Database
DATABASE_URL="mysql://user:password@localhost:3306/procheck"

# JWT
JWT_SECRET="your-super-secret-jwt-key-min-32-chars"
JWT_EXPIRES_IN="7d"

# Google OAuth (opcional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"

# Email (opcional, para notificaciones)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
```

## Scripts

### Backend

| Command | Description |
|---------|-------------|
| `pnpm run start` | Start production server |
| `pnpm run start:dev` | Start with hot reload |
| `pnpm run build` | Build for production |
| `pnpm run test` | Run unit tests |
| `pnpm run test:cov` | Run tests with coverage |
| `pnpm run lint` | Lint and fix code |
| `pnpm prisma studio` | Open Prisma database GUI |

### Frontend

| Command | Description |
|---------|-------------|
| `pnpm start` | Start dev server (localhost:4200) |
| `pnpm build` | Build for production |
| `pnpm test` | Run unit tests (Karma) |

## API Documentation

### Authentication

#### Login with credentials
```http
POST /auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Login with Google
```http
GET /auth/google
```

#### Get current user
```http
GET /auth/profile
Authorization: Bearer <jwt_token>
```

### Checklists

```http
GET    /checklist           # List all checklists
POST   /checklist           # Create checklist
GET    /checklist/:id       # Get checklist by ID
PUT    /checklist/:id       # Update checklist
DELETE /checklist/:id       # Delete checklist
```

### Dashboard

```http
GET /dashboard/stats        # Get dashboard statistics
GET /dashboard/metrics     # Get metrics data
```

### Search

```http
GET /search?q=query         # Search across all entities
```

## Deployment

### Frontend (Vercel)

El frontend está configurado para deploy en Vercel:

```bash
cd checklists-application
vercel
```

La configuración `vercel.json` redirige todas las rutas a `index.html` para Angular routing.

### Backend

Para deployar el backend, usa cualquier plataforma que soporte Node.js:

```bash
cd back
pnpm run build
pnpm run start:prod
```

## Development

### Code Style

- **Backend**: ESLint + Prettier (NestJS conventions)
- **Frontend**: Angular CLI schematics + ESLint

```bash
# Lint backend
cd back && pnpm run lint

# Format backend
cd back && pnpm run format
```

### Testing

```bash
# Backend tests
cd back && pnpm run test

# Frontend tests
cd checklists-application && pnpm test
```

## License

MIT
