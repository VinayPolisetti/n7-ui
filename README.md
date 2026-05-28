# N7 UI Implementation

This repository contains the frontend application and backend API for the True-N7 platform (CB7 digital banking interface).

## High-Level Architecture

```mermaid
flowchart LR
    Client[Browser / SPA] -->|REST / JSON| Server[Express API Server]
    
    subgraph Frontend ["React Frontend (Vite)"]
        UI["React Components"] --> Query["React Query"]
        Query --> API_Client["API Client"]
    end
    
    subgraph Backend ["Node.js Backend"]
        Server --> Routes["Route Handlers"]
        Routes --> Logic["Controllers & Logic"]
        Logic --> DB[("Database / External APIs")]
    end
    
    subgraph Shared ["Shared Definitions"]
        Zod["Zod Schemas"]
        Types["TS Interfaces"]
    end
    
    Frontend -.->|Validates| Shared
    Backend -.->|Validates| Shared
```

The application uses a decoupled client-server architecture:
- **Frontend SPA**: Completely handles UI, routing, and user state. It communicates with the backend exclusively via APIs.
- **Backend API**: A lightweight Express server that handles secure business logic, data persistence, and external service orchestration.
- **Shared Contracts**: Both ends consume the same TypeScript interfaces and Zod schemas, enforcing end-to-end type safety and identical validation rules across the network boundary.


## Architecture & Tech Stack

This is a decoupled single-page application (SPA) supported by an Express server. 

**Frontend**
- **React 18 & Vite**: Core UI library and build tool. We use Vite instead of Webpack for faster HMR and build times.
- **TypeScript**: Used strictly across the stack to catch type issues early.
- **Tailwind CSS 3**: Handles styling via utility classes to keep the CSS bundle small and prevent specificity clashes.
- **Radix UI**: Provides accessible, unstyled component primitives (modals, dropdowns) so we don't have to rebuild accessibility logic from scratch.
- **Framer Motion & Three.js**: Used for specific interactive UI components and 3D rendering.
- **React Router 6**: Client-side routing.
- **React Query & Zod**: React Query handles async state and caching. Zod provides schema validation for forms and API responses.

**Backend**
- **Node.js & Express**: A lightweight server that handles API requests and serves the client in production.
- **Shared Types**: We share Zod schemas and TypeScript interfaces between the client and server to guarantee type safety across the network boundary.

## Development Setup

Requirements:
- Node.js (v18+)
- pnpm (v10+)

1. Install dependencies:
   ```bash
   pnpm install
   ```

2. Start the dev server (runs both Vite and Express locally):
   ```bash
   pnpm dev
   ```
   The app will be available at `http://localhost:5173`.

## Production Build

To build the application for production:
```bash
pnpm build
```
This runs `build:client` and `build:server` sequentially, placing the static assets and compiled server code into the `dist` directory.

## Project Structure

- `client/`: React SPA source code.
  - `components/`: Generic, reusable UI components.
  - `pages/`: Route-level components and page sections.
- `server/`: Express backend source code.
- `shared/`: TypeScript interfaces and Zod schemas shared between client and server.
- `package.json`: Dependency definitions and workspace scripts.
- `vite.config.ts` / `vite.config.server.ts`: Build configurations for the client and server.

## Notes on Styling

- We rely on Tailwind for almost all styling. Avoid adding raw CSS unless absolutely necessary (e.g., complex SVG gradient strokes).
- Use the `cn()` utility (`clsx` + `tailwind-merge`) when composing classes conditionally to avoid conflicts.
