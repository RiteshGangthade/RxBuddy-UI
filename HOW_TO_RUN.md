# RxBuddy Frontend - How to Run

## Prerequisites

- **Node.js 18+** and npm
- Backend services running (see [RxBuddy-api](https://github.com/RiteshGangthade/RxBuddy-api))

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create `.env` file (or use existing `.env.example`):
```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

### 3. Start Development Server

```bash
npm run dev
```

Frontend will be available at: **http://localhost:5173**

## Login Credentials

| Field | Value |
|-------|-------|
| **Phone** | `9999999999` |
| **Password** | `Admin@123` |

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Tech Stack

- **React 18** with TypeScript
- **Redux Toolkit** for state management
- **Tailwind CSS v4** with custom teal/emerald theme
- **Vite** for build tooling
- **React Router v6** for routing
- **Axios** for API calls

## Project Structure

```
src/
├── api/                 # API client functions
├── app/                 # Redux store configuration
├── components/
│   ├── common/          # Reusable UI components
│   └── layout/          # Layout components
├── features/            # Redux slices by feature
│   ├── auth/
│   ├── card/
│   ├── tenant/
│   ├── ui/
│   └── user/
├── pages/               # Page components
│   ├── auth/
│   ├── cards/
│   ├── dashboard/
│   ├── tenants/
│   └── users/
├── routes/              # Route definitions
├── styles/              # Global styles
├── types/               # TypeScript types
└── utils/               # Utility functions
```

## Backend Requirements

Ensure the following backend services are running:

| Service | Port |
|---------|------|
| API Gateway | 8080 |
| Auth Service | 8081 |
| User Service | 8083 |
| Tenant Service | 8084 |
| Card Service | 8089 |

See [RxBuddy-api](https://github.com/RiteshGangthade/RxBuddy-api) for backend setup instructions.

## Troubleshooting

### API Connection Errors
- Ensure backend API Gateway is running on port 8080
- Check CORS configuration in API Gateway
- Verify `VITE_API_BASE_URL` in `.env`

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### TypeScript Errors
```bash
# Check for type errors
npx tsc --noEmit
```
