# TheKeloConnect - Community Web Application

## Overview

TheKeloConnect is a modern community web application that allows users to create profiles, share posts, and connect with other community members. The project now includes two implementations:

1. **React Application**: A full-stack TypeScript setup with React frontend, Node.js/Express backend, and Firebase integration
2. **Single HTML File**: A complete vanilla JavaScript implementation in a single HTML file with Firebase, as originally requested

Both implementations feature user authentication, post creation/viewing, real-time updates, like system, and user directory functionality.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on top of Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack React Query for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Authentication Flow**: Firebase Authentication with custom auth hooks

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Storage Interface**: Abstract storage layer with in-memory implementation (MemStorage)
- **Development Setup**: Hot reload with Vite integration in development mode
- **API Structure**: RESTful API design with /api prefix routing

### Data Storage Solutions
- **Primary Database**: Firebase Realtime Database for real-time data synchronization
- **Schema Management**: Drizzle ORM with PostgreSQL configuration (though currently using Firebase)
- **Data Validation**: Zod schemas for runtime type validation
- **Storage Interface**: Abstracted storage layer allowing for multiple implementations

### Authentication and Authorization
- **Provider**: Firebase Authentication
- **Methods**: Email/password authentication
- **Session Management**: Firebase handles session persistence
- **User Profiles**: Custom user profile system with Firebase Realtime Database storage
- **Security**: Firebase security rules for data access control

### Key Features Implementation
- **User Registration/Login**: Firebase Auth with profile creation
- **Post Creation**: Text-based posts with optional image URLs
- **Real-time Updates**: Firebase Realtime Database listeners for live feed updates
- **Like System**: Post interaction with real-time like count updates
- **Comment System**: Nested comments on posts (schema ready, UI implementation pending)
- **User Directory**: Browse community members with profile information
- **Responsive Design**: Mobile-first approach with dedicated mobile navigation

### Development and Build Process
- **Development**: Vite dev server with Express API integration
- **Type Safety**: Full TypeScript coverage across frontend, backend, and shared code
- **Code Organization**: Monorepo structure with shared schemas and utilities
- **Build Process**: Vite for frontend bundling, esbuild for backend compilation

## Project Files

### Single HTML Implementation
- **thekeloconnect.html**: Complete standalone web application with all functionality in one file
  - Vanilla JavaScript with Firebase SDK modules
  - Responsive CSS design with mobile-first approach
  - Real-time authentication and data synchronization
  - All features from the original requirements implemented

### React Application Files
- **client/**: React frontend with TypeScript
- **server/**: Node.js/Express backend
- **shared/**: Common schemas and types

## External Dependencies

### Core Firebase Services
- **Firebase Authentication**: User registration, login, and session management
- **Firebase Realtime Database**: Real-time data storage and synchronization
- **Firebase Storage**: Prepared for future image upload functionality

### UI and Styling
- **Radix UI**: Headless UI primitives for accessibility and functionality
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography
- **Class Variance Authority**: Utility for creating variant-based component APIs

### Development Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Type safety across the entire application
- **ESBuild**: Fast JavaScript bundler for backend compilation
- **PostCSS**: CSS processing with Autoprefixer

### Data Management
- **TanStack React Query**: Server state management and caching
- **Zod**: Runtime schema validation and type inference
- **Drizzle ORM**: Database toolkit (configured but not actively used with current Firebase setup)
- **React Hook Form**: Form state management and validation

### Utilities and Helpers
- **Date-fns**: Date manipulation and formatting
- **clsx/tailwind-merge**: Conditional CSS class management
- **Wouter**: Lightweight client-side routing
- **Nanoid**: Unique ID generation

The application follows modern web development practices with a focus on type safety, real-time functionality, and responsive design. The architecture allows for easy scaling and maintenance while providing a smooth user experience across devices.