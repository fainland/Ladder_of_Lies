# Ladder of Lies

## Overview

Ladder of Lies is a fact-checking web application that tracks verifiably false or misleading public claims made by high-authority figures and documents their connection to subsequent policy actions and democratic processes. The application features a comprehensive database of claims with detailed rebuttals, source citations, and thematic "ladders" that show how misinformation progresses from initial claims to real-world consequences.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes

### September 5, 2025 - Dynamic Statistics & Search System Implementation
- **Dynamic Statistics System**: Implemented comprehensive runtime calculation system across all components (Home, FigureDetail, PersonSummary, LadderDetail, CaseStudies) 
- **Search Filtering Fix**: Resolved critical URL-state synchronization bug using custom events and multiple event listeners
- **Performance Optimizations**: Enhanced filtering performance with proper state management and null safety improvements
- **Testing Verification**: All major functionality validated including navigation, filtering, and dynamic statistics display

## System Architecture

### Frontend Architecture
- **React + TypeScript**: Modern component-based frontend using React 18 with TypeScript for type safety
- **Wouter**: Lightweight client-side routing library for navigation between pages
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **State Management**: React Query for server state management and local React state for UI interactions
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Express.js**: Node.js web framework serving as the API layer
- **TypeScript**: Full-stack type safety with shared schema definitions
- **Development Setup**: Hot module replacement with Vite integration for seamless development experience
- **Storage Interface**: Modular storage system with in-memory implementation (ready for database integration)

### Data Management
- **Schema Design**: Centralized schema definitions in `/shared/schema.ts` using Drizzle ORM and Zod for validation
- **Database Ready**: Drizzle configuration with PostgreSQL dialect prepared for production database
- **Seed Data**: JSON-based development data for testing and demonstration purposes
- **Data Models**: Three core entities - Claims (fact-checked statements), Figures (public personalities), and Ladders (thematic case studies)

### UI/UX Design System
- **Component Library**: Custom-built components using Radix UI primitives with shadcn/ui styling
- **Responsive Design**: Mobile-first approach with adaptive layouts
- **Accessibility**: WCAG-compliant components with proper ARIA labels and keyboard navigation
- **Theme System**: Light/dark mode support with CSS custom properties
- **Typography**: Custom font stack with Inter, Inter Tight, and JetBrains Mono

### Key Features
- **Claim Tracking**: Detailed fact-checking with tier-based classification (false, misleading, unfounded)
- **Source Management**: Comprehensive citation system with multiple source types and verification
- **Figure Profiles**: Individual profiles for public figures with claim statistics and topic analysis
- **Ladder Visualization**: Step-by-step progression showing how claims lead to actions and outcomes
- **Advanced Filtering**: Multi-dimensional search and filtering by topics, people, dates, and claim types with URL synchronization
- **Dynamic Statistics**: All numerical data (totals, percentages, trends) computed at runtime from dataset
- **Social Features**: Bookmarking, sharing, and tip submission functionality

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database driver for production deployment
- **drizzle-orm**: Type-safe ORM for database operations with strong TypeScript integration
- **@tanstack/react-query**: Server state management for data fetching and caching
- **express**: Web application framework for API server

### UI Component Libraries
- **@radix-ui/***: Headless UI primitives for accessible component foundation
- **tailwindcss**: Utility-first CSS framework for styling
- **class-variance-authority**: Type-safe component variant management
- **lucide-react**: Consistent icon library

### Development Tools
- **vite**: Build tool for fast development and optimized production builds
- **typescript**: Static type checking across the entire application
- **@replit/vite-plugin-***: Replit-specific development enhancements

### Form and Validation
- **react-hook-form**: Performant form library with minimal re-renders
- **@hookform/resolvers**: Integration between react-hook-form and Zod validation
- **zod**: Schema validation for runtime type checking

### Date and Utility Libraries
- **date-fns**: Modern date utility library for formatting and manipulation
- **nanoid**: Compact URL-safe unique ID generator
- **clsx**: Utility for conditional CSS class concatenation