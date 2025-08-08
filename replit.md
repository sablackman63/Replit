# iFUISION - Automated Federal IT Investment Management

## Overview

iFUISION (Integrated Federal Unified Information System) is a comprehensive web application designed for automated federal IT investment management, compliance monitoring, and workflow approvals. The system provides automated budget calculations, file processing capabilities, real-time system monitoring, and integration with external services like JIRA and ServiceNow. Built as a full-stack TypeScript application, it features a React frontend with shadcn/ui components and an Express.js backend with PostgreSQL database integration.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for build tooling
- **UI Library**: shadcn/ui components built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Design System**: Custom theme with Inter and JetBrains Mono fonts, comprehensive color palette

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with JSON responses
- **File Processing**: Multer middleware for file uploads with type validation
- **Error Handling**: Centralized error middleware with structured error responses
- **Logging**: Custom request/response logging with duration tracking

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for migrations and schema evolution
- **Connection**: Neon Database serverless PostgreSQL with connection pooling
- **Data Models**: Comprehensive schema covering users, projects, budget allocations, automation jobs, file processing, workflow approvals, system logs, and compliance scores

### Authentication and Authorization
- **Authentication**: Username/password based with session management
- **Session Storage**: PostgreSQL session store using connect-pg-simple
- **User Roles**: Role-based access control with admin and user roles
- **Security**: Input validation and sanitization throughout the application

### Automation and Background Services
- **Automation Engine**: Scheduled job execution system with configurable cron-like scheduling
- **File Processor**: Asynchronous file processing queue for documents, spreadsheets, and project files
- **Notification Service**: Multi-channel notification system (email, dashboard, webhooks)
- **Scheduler Service**: Centralized task scheduling with periodic automation jobs
- **Background Jobs**: Support for budget calculations, data synchronization, and compliance checking

### Development and Deployment
- **Build System**: Vite for frontend bundling, esbuild for backend compilation
- **Development**: Hot module replacement and runtime error overlays
- **Type Safety**: Comprehensive TypeScript coverage across frontend and backend
- **Code Organization**: Monorepo structure with shared schema and utilities

## External Dependencies

- **Database**: Neon Database (PostgreSQL) for primary data storage
- **UI Components**: Radix UI primitives for accessible component foundation
- **Styling**: Tailwind CSS for utility-first styling approach
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Date Handling**: date-fns for date manipulation and formatting
- **File Processing**: Support for CSV, PDF, Excel, Word, and Microsoft Project files
- **Charts**: Recharts integration for data visualization
- **Icons**: Lucide React for consistent iconography
- **Development Tools**: Replit integration with cartographer and runtime error modal plugins