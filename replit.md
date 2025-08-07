# Overview

This is a full-stack web application for Clentra B.V., a Dutch multiservice contractor offering construction, cleaning, landscaping, and moving services. The application serves as a professional company website with multilingual support (English and Dutch), featuring service showcases, company information, and a contact form for customer inquiries.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: TailwindCSS with custom CSS variables for brand colors (navy, teal, orange, yellow)
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state and data fetching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Internationalization**: Custom hook-based i18n system supporting English and Dutch

## Backend Architecture
- **Runtime**: Node.js with Express.js server
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with structured error handling and request logging
- **Validation**: Zod schemas for runtime type checking and API validation
- **Development**: Hot reload with Vite integration for full-stack development experience

## Component Structure
- Modular component architecture with reusable UI components
- Custom components for business logic (Header, Hero, Services, About, Contact, Footer)
- Comprehensive UI component library from Shadcn/ui
- Mobile-responsive design with smooth scrolling navigation

## Data Storage Solutions
- **Database**: PostgreSQL configured for production use
- **ORM**: Drizzle ORM with type-safe queries and migrations
- **Database Provider**: Neon Database (@neondatabase/serverless)
- **Development Storage**: In-memory storage implementation for development/testing
- **Schema Management**: Centralized schema definitions in shared directory

## Authentication and Authorization
- User schema defined with username/password fields
- UUID-based user identification using PostgreSQL's gen_random_uuid()
- Session management setup ready for implementation
- Storage abstraction layer for flexible user management

## Build and Deployment
- **Production Build**: Vite for frontend, esbuild for backend bundling
- **Development**: Concurrent frontend and backend development with HMR
- **Asset Management**: Vite handles static assets with proper path resolution
- **Environment Management**: Environment-specific configurations for database and API endpoints

# External Dependencies

## Core Framework Dependencies
- **React Ecosystem**: React, React DOM, React Hook Form, React Query
- **Build Tools**: Vite, esbuild, TypeScript compiler
- **Database**: PostgreSQL via Neon Database serverless driver
- **ORM**: Drizzle ORM with Drizzle Kit for migrations

## UI and Styling
- **Component Library**: Complete Radix UI suite for accessible components
- **Styling**: TailwindCSS with PostCSS for processing
- **Icons**: Lucide React for consistent iconography
- **Utilities**: clsx, tailwind-merge for conditional styling

## Development Tools
- **Type Safety**: TypeScript, Zod for runtime validation
- **Linting/Formatting**: ESLint and Prettier configurations
- **Development Experience**: Replit integration with cartographer and error overlay plugins
- **Font Loading**: Google Fonts (Inter) integration

## Additional Libraries
- **Date Handling**: date-fns for date manipulation
- **Carousel**: Embla Carousel for image/content carousels  
- **Command Palette**: cmdk for search interfaces
- **Utilities**: nanoid for ID generation, class-variance-authority for component variants

The application is designed as a professional company website with a focus on user experience, performance, and maintainability, featuring a clean architecture that separates concerns between frontend presentation, backend API logic, and data persistence layers.