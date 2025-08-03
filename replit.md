# Replit.md

## Overview

This is a full-stack web application for work order and technician management, built with Express.js backend and React frontend. The system manages customers, orders, users, work assignments, and organizational structures (regions, branches, positions). It features a modern UI built with shadcn/ui components and uses Drizzle ORM with PostgreSQL for data persistence.

## User Preferences

- Preferred communication style: Simple, everyday language
- Application name: MrVu CRM  
- Language: Vietnamese
- Authentication: Login/Signup required
- Access control: Users can only access data from their assigned region

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, built using Vite
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **State Management**: TanStack Query (React Query) for server state management
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database ORM**: Drizzle ORM for type-safe database queries
- **API Design**: RESTful API endpoints following standard HTTP conventions
- **Error Handling**: Centralized error handling middleware
- **Request Logging**: Built-in request/response logging for API endpoints
- **Development**: Hot reloading with Vite integration for development mode

### Database Schema
The application uses PostgreSQL with the following main entities:
- **Users**: Authentication and role-based system with positions and regions
- **Customers**: Client information with status tracking
- **Orders**: Work orders with detailed tracking (status, technician assignments, product codes)
- **Regions & Branches**: Organizational hierarchy for geographic management
- **Positions**: Role-based access control (Admin=0, Group Admin=1, Manager=2, Roles>=3)
- **Work Types & Assignments**: Technician scheduling with overtime and travel tracking

### Key Design Patterns
- **Separation of Concerns**: Clear separation between client, server, and shared code
- **Type Safety**: Full TypeScript implementation with shared types between frontend and backend
- **Component Composition**: Reusable UI components following atomic design principles
- **Repository Pattern**: Storage layer abstraction for database operations
- **Query Invalidation**: Automatic cache updates after mutations using TanStack Query

### Authentication & Authorization
- Full authentication system with login/signup pages
- Session-based authentication with Express sessions
- Position-based role system with numeric codes for hierarchical permissions
- User status tracking (active/inactive)
- Regional access control - users can only access data from their assigned region
- Vietnamese language interface throughout the application

## External Dependencies

### Database
- **Neon Database**: Serverless PostgreSQL database with WebSocket support
- **Connection Pooling**: Built-in connection management for production scalability

### UI Libraries
- **Radix UI**: Headless component primitives for accessibility
- **Lucide React**: Icon library for consistent iconography
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens

### Development Tools
- **Drizzle Kit**: Database migration and schema management
- **ESBuild**: Fast bundling for production builds
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Validation & Forms
- **Zod**: Schema validation for both client and server
- **React Hook Form**: Performant form handling with minimal re-renders
- **Drizzle-Zod**: Automatic schema generation from database tables

### Production Considerations
- **Vite Plugin Runtime Error Modal**: Development error handling
- **Replit Integration**: Development environment optimization
- **Static Asset Serving**: Production-ready static file serving