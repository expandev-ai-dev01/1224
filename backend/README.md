# Shopping List Management System - Backend API

## Overview

Backend REST API for the Shopping List Management System, built with Node.js, Express, and TypeScript.

## Features

- RESTful API architecture
- TypeScript for type safety
- Express.js framework
- Zod validation
- Comprehensive error handling
- API versioning support
- CORS configuration
- Security middleware (Helmet)
- Request compression
- Logging with Morgan

## Technology Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Validation**: Zod
- **Testing**: Jest

## Project Structure

```
src/
├── api/                    # API controllers
│   └── v1/                 # API version 1
│       ├── external/       # Public endpoints
│       └── internal/       # Authenticated endpoints
├── routes/                 # Route definitions
│   └── v1/                 # Version 1 routes
├── middleware/             # Express middleware
├── services/               # Business logic
├── utils/                  # Utility functions
├── constants/              # Application constants
├── instances/              # Service instances
├── tests/                  # Global test utilities
├── config/                 # Configuration
└── server.ts               # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`

### Development

Start development server with hot reload:
```bash
npm run dev
```

The API will be available at `http://localhost:3000`

### Building

Build for production:
```bash
npm run build
```

### Production

Start production server:
```bash
npm start
```

### Testing

Run tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

Generate coverage report:
```bash
npm run test:coverage
```

### Linting

Run ESLint:
```bash
npm run lint
```

Fix linting issues:
```bash
npm run lint:fix
```

## API Documentation

### Base URL

- Development: `http://localhost:3000/api/v1`
- Production: `https://api.yourdomain.com/api/v1`

### Health Check

```
GET /health
```

Returns server health status.

### API Versioning

The API uses URL path versioning:
- `/api/v1/...` - Version 1 (current)

### Response Format

#### Success Response
```json
{
  "success": true,
  "data": {},
  "metadata": {
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Error Response
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Error message",
    "details": {}
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|----------|
| NODE_ENV | Environment mode | development |
| PORT | Server port | 3000 |
| API_VERSION | API version | v1 |
| CORS_ORIGINS | Allowed CORS origins | localhost:3000,localhost:3001,localhost:5173 |
| CACHE_TTL | Cache time-to-live (seconds) | 3600 |
| CACHE_CHECK_PERIOD | Cache check period (seconds) | 600 |

## Development Guidelines

### Code Style

- Use TypeScript strict mode
- Follow ESLint rules
- Use 2 spaces for indentation
- Maximum line length: 120 characters
- Use single quotes for strings

### Naming Conventions

- Files: camelCase (e.g., `userService.ts`)
- API routes: kebab-case (e.g., `/shopping-list`)
- Functions: camelCase with action verbs
- Classes/Interfaces: PascalCase
- Constants: UPPER_SNAKE_CASE

### Testing

- Write unit tests for all services
- Write integration tests for API endpoints
- Maintain test coverage above 80%
- Use descriptive test names

## Contributing

Feature implementations should follow the established patterns:

1. Create service logic in `src/services/[feature]/`
2. Create API controllers in `src/api/v1/internal/[feature]/`
3. Add routes in `src/routes/v1/`
4. Include comprehensive tests
5. Update documentation

## License

ISC
