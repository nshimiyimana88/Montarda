# Montarda Rwanda - Luxury Hotel Website

## Overview

Montarda is a luxury hotel and adventure destination website for a property in Rwanda. The application serves as a marketing and booking platform featuring multiple content pages (Hotel, Adventure, Sustainability, Dining & Wellness), contact forms, and reservation functionality. Built as a full-stack TypeScript application with a React frontend and Express backend, connected to a PostgreSQL database.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state and API calls
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming (earthy tones palette - forest green, stone grey, warm wood, gold accent)
- **Animations**: Framer Motion for page transitions and scroll animations
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **Typography**: Playfair Display (serif) for headings, DM Sans (sans-serif) for body text

### Backend Architecture
- **Framework**: Express 5 running on Node.js with TypeScript
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for input validation and type-safe responses
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Development**: Vite dev server integration with HMR support for the frontend

### Data Layer
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Tables**:
  - `inquiries` - Contact form submissions (name, email, subject, message)
  - `bookings` - Room reservation requests (guest info, dates, room type, notes)
  - `subscribers` - Newsletter email subscriptions
- **Migrations**: Drizzle Kit for schema management (`db:push` command)

### Shared Code Pattern
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts` - Database table definitions and Zod insert schemas
- `routes.ts` - API contract definitions with input/output schemas, enabling type-safe API calls

### Build System
- **Development**: `tsx` for running TypeScript directly
- **Production Build**: Custom build script using esbuild for server and Vite for client
- **Output**: Server bundles to `dist/index.cjs`, client to `dist/public/`

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: `drizzle-orm` with `pg` driver for database operations
- **Session Storage**: `connect-pg-simple` available for session management

### Frontend Libraries
- **UI Primitives**: Full Radix UI component suite (dialog, popover, select, tabs, etc.)
- **Date Handling**: `date-fns` for formatting, `react-day-picker` for calendar UI
- **Icons**: Lucide React icon library
- **Carousel**: Embla Carousel for image sliders

### Development Tools
- **Replit Plugins**: `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner` for enhanced Replit development experience