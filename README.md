# 🏠 My Home - Buyer Lead Management System

<div align="center">
  
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3748?style=for-the-badge&logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-336791?style=for-the-badge&logo=postgresql)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38B2AC?style=for-the-badge&logo=tailwind-css)
![NextAuth](https://img.shields.io/badge/NextAuth.js-4-purple?style=for-the-badge&logo=next.js)

A comprehensive real estate lead management system built with modern web technologies. Streamline your buyer lead capture, organization, and tracking with powerful filtering, search, and import/export capabilities.

[ [📚 Documentation](#setup) • [🚀 Features](#features)

</div>

---

## 📋 Table of Contents

- [🎯 Overview](#overview)
- [⚡ Features](#features)
- [🛠️ Tech Stack](#tech-stack)
- [🚀 Quick Start](#quick-start)
- [⚙️ Installation](#installation)
- [🗄️ Database Setup](#database-setup)
- [🔧 Environment Variables](#environment-variables)
- [📱 Usage](#usage)
- [🏗️ Project Structure](#project-structure)
- [🔒 Authentication & Security](#authentication--security)
- [📊 Data Model](#data-model)
- [🎨 UI/UX Design](#uiux-design)
- [🧪 Validation](#validation)
- [📈 Performance](#performance)
- [🚀 Deployment](#deployment)
- [🤝 Contributing](#contributing)

---

## 🎯 Overview

**My Home** is a professional real estate lead management application designed to help real estate agents and agencies efficiently capture, organize, and track potential buyers. The system provides a complete workflow from initial lead capture to conversion tracking.

### Key Capabilities:

- **Lead Capture**: Beautiful, validated forms for capturing buyer information
- **Smart Organization**: Advanced filtering and search across all lead data
- **Pipeline Management**: Track leads through various stages of the sales process
- **Data Import/Export**: Bulk operations with CSV files for easy data management
- **Historical Tracking**: Complete audit trail of all lead changes
- **User Management**: Secure authentication with role-based permissions

---

## ⚡ Features

### 🎯 Core Functionality

- ✅ **Complete CRUD Operations** - Create, read, update, delete buyer leads
- ✅ **Advanced Search & Filtering** - Real-time search with URL-synced filters
- ✅ **Smart Pagination** - Server-side pagination with configurable page sizes
- ✅ **Data Validation** - Comprehensive client and server-side validation
- ✅ **Authentication System** - Secure login/signup with session management
- ✅ **Role-based Access Control** - User and admin roles with proper permissions
- ✅ **Responsive Design** - Mobile-first design that works on all devices

### 📊 Data Management

- ✅ **CSV Import/Export** - Bulk data operations with error handling
- ✅ **Change History Tracking** - Complete audit trail of all modifications
- ✅ **Concurrency Control** - Optimistic locking to prevent data conflicts
- ✅ **Data Integrity** - Referential integrity with proper foreign keys
- ✅ **Backup & Recovery** - Database migrations with rollback capabilities

### 🎨 User Experience

- ✅ **Modern UI/UX** - Clean, professional interface with Tailwind CSS
- ✅ **Real-time Feedback** - Loading states and instant validation feedback
- ✅ **Accessibility** - WCAG compliant with keyboard navigation support
- ✅ **Error Handling** - Comprehensive error boundaries and user-friendly messages
- ✅ **Progressive Enhancement** - Works with JavaScript disabled

### 🔍 Advanced Features

- ✅ **Smart Search** - Debounced search across multiple fields
- ✅ **Dynamic Filtering** - Filter by city, property type, status, timeline
- ✅ **Status Management** - Visual status indicators with color coding
- ✅ **Tag System** - Flexible tagging for lead categorization
- ✅ **Budget Tracking** - Min/max budget ranges with validation

---

## 🛠️ Tech Stack

### Frontend

- **[Next.js 14](https://nextjs.org/)** - React framework with App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Type-safe JavaScript
- **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first CSS framework
- **[React Hook Form](https://react-hook-form.com/)** - Performant forms with easy validation

### Backend

- **[Next.js API Routes](https://nextjs.org/docs/api-routes/introduction)** - Serverless API endpoints
- **[Prisma ORM](https://www.prisma.io/)** - Type-safe database access
- **[PostgreSQL](https://www.postgresql.org/)** - Robust relational database
- **[NextAuth.js](https://next-auth.js.org/)** - Complete authentication solution

### Validation & Security

- **[Zod](https://zod.dev/)** - Schema validation for TypeScript
- **[bcrypt](https://www.npmjs.com/package/bcrypt)** - Password hashing
- **[CSRF Protection](https://nextjs.org/docs/advanced-features/security-headers)** - Built-in security headers

### Development Tools

- **[ESLint](https://eslint.org/)** - Code linting
- **[Prettier](https://prettier.io/)** - Code formatting
- **[Husky](https://typicode.github.io/husky/)** - Git hooks
- **[TypeScript Strict Mode](https://www.typescriptlang.org/tsconfig#strict)** - Maximum type safety

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/yourusername/my-home-buyer-leads.git
cd my-home-buyer-leads

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your configuration

# Set up the database
npx prisma generate
npx prisma db push
npx prisma db seed

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

---

## ⚙️ Installation

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **PostgreSQL** >= 13.0 (or Supabase account)
- **Git** >= 2.0.0

### Step-by-Step Installation

1. **Clone the Repository**

   ```bash
   git clone https://github.com/yourusername/my-home-buyer-leads.git
   cd my-home-buyer-leads
   ```

2. **Install Dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**

   ```bash
   cp .env.example .env.local
   ```

4. **Database Setup**

   ```bash
   # Generate Prisma Client
   npx prisma generate

   # Push schema to database
   npx prisma db push

   # Seed with sample data
   npx prisma db seed
   ```

5. **Start Development Server**
   ```bash
   npm run dev
   ```

---

## 🗄️ Database Setup

### Local PostgreSQL

```bash
# Install PostgreSQL (macOS with Homebrew)
brew install postgresql
brew services start postgresql

# Create database
createdb my_home_db

# Update .env.local
DATABASE_URL="postgresql://username:password@localhost:5432/my_home_db"
```

### Using Supabase (Recommended)

1. Create account at [supabase.com](https://supabase.com)
2. Create new project
3. Copy connection string to `DATABASE_URL`
4. Run migrations: `npx prisma db push`

### Database Commands

```bash
# Reset database (⚠️ Deletes all data)
npx prisma db push --force-reset

# View data in Prisma Studio
npx prisma studio

# Create and apply migration
npx prisma migrate dev --name init

# Generate Prisma client after schema changes
npx prisma generate
```

---

## 🔧 Environment Variables

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/my_home_db"

# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-jwt-secret-key-here

# Optional: Email Provider (for magic links)
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=your-email@gmail.com
EMAIL_SERVER_PASSWORD=your-app-password
EMAIL_FROM=noreply@yourdomain.com

# Optional: Analytics
NEXT_PUBLIC_GA_ID=your-google-analytics-id

# Environment
NODE_ENV=development
```

### Environment Variable Descriptions:

- `DATABASE_URL`: PostgreSQL connection string
- `NEXTAUTH_URL`: Full URL of your application
- `NEXTAUTH_SECRET`: Random string for JWT token encryption
- Email variables: For magic link authentication (optional)

---

## 📱 Usage

### 🏠 Main Dashboard

Access the main dashboard at `/buyers` to view all leads with:

- **Search**: Real-time search across name, phone, and email
- **Filters**: Filter by city, property type, status, and timeline
- **Sorting**: Sort by any column with visual indicators
- **Pagination**: Navigate through large datasets efficiently

### ➕ Adding New Leads

1. Navigate to `/buyers/new`
2. Fill out the comprehensive lead form
3. Form validates in real-time with helpful error messages
4. Submit to automatically track the lead

### 📝 Managing Leads

- **View Details**: Click on any lead to see complete information
- **Edit Information**: Update lead details with validation
- **Track Changes**: View complete history of all modifications
- **Status Updates**: Move leads through the sales pipeline

### 📤 Import/Export

- **CSV Import**: Upload files with up to 200 leads
- **Error Handling**: See detailed validation errors by row
- **CSV Export**: Download filtered results as CSV
- **Bulk Operations**: Process multiple leads simultaneously

---

## 🏗️ Project Structure

```
my-home-buyer-leads/
├── 📁 app/                    # Next.js App Router
│   ├── 📁 api/               # API endpoints
│   │   ├── 📁 auth/          # Authentication routes
│   │   └── 📁 buyers/        # Buyer CRUD operations
│   ├── 📁 buyers/            # Buyer pages
│   │   ├── 📁 [id]/          # Dynamic buyer detail pages
│   │   └── 📁 new/           # New buyer form
│   ├── layout.tsx            # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── 📁 src/
│   ├── 📁 components/        # Reusable UI components
│   │   ├── 📁 buyers/        # Buyer-specific components
│   │   └── 📁 ui/            # Generic UI components
│   └── 📁 lib/               # Utility functions
│       ├── 📁 validations/   # Zod schemas
│       ├── auth-utils.ts     # Authentication utilities
│       └── prisma.ts         # Prisma client
├── 📁 prisma/                # Database schema and migrations
│   ├── schema.prisma         # Prisma schema
│   └── seed.ts              # Database seeding
├── 📁 public/                # Static assets
└── 📋 Configuration files    # TypeScript, Tailwind, etc.
```

---

## 🔒 Authentication & Security

### Authentication Strategy

- **NextAuth.js** with credentials provider
- **bcrypt** for password hashing with salt rounds
- **JWT tokens** with secure HTTP-only cookies
- **CSRF protection** enabled by default

### Authorization Model

```typescript
// User Roles
enum UserRole {
  USER = "user", // Can manage own leads
  ADMIN = "admin", // Can manage all leads
}

// Permission Checks
const canEdit = isAdmin || isOwner;
const canDelete = isAdmin;
const canView = true; // All authenticated users
```

### Security Features

- ✅ **Route Protection** - All buyer routes require authentication
- ✅ **Owner Validation** - Users can only edit their own leads
- ✅ **Input Sanitization** - All inputs validated and sanitized
- ✅ **SQL Injection Protection** - Prisma ORM prevents SQL injection
- ✅ **XSS Prevention** - Content properly escaped in templates
- ✅ **Rate Limiting** - API endpoints have request limits

---

## 📊 Data Model

### Core Entities

#### 👤 User

```typescript
model User {
  id        String   @id @default(uuid())
  name      String?
  email     String   @unique
  password  String
  role      String   @default("user")
  createdAt DateTime @default(now())

  // Relations
  buyers       Buyer[]        @relation("OwnerBuyers")
  buyerChanges BuyerHistory[] @relation("UserChanges")
}
```

#### 🏠 Buyer (Lead)

```typescript
model Buyer {
  id           String       @id @default(uuid())
  fullName     String       @db.VarChar(80)
  email        String?      // Optional
  phone        String       @db.VarChar(15)
  city         City         // Enum
  propertyType PropertyType // Enum
  bhk          BHK?         // Optional, enum
  purpose      Purpose      // Enum: Buy/Rent
  budgetMin    Int?
  budgetMax    Int?
  timeline     Timeline     // Enum
  source       Source       // Enum
  status       Status       @default(New) // Enum
  notes        String?      @db.VarChar(1000)
  tags         String[]     @default([])
  ownerId      String       @db.Uuid
  createdAt    DateTime     @default(now())
  updatedAt    DateTime     @updatedAt

  // Relations
  owner   User           @relation("OwnerBuyers")
  history BuyerHistory[]
}
```

#### 📝 BuyerHistory

```typescript
model BuyerHistory {
  id        String   @id @default(uuid())
  buyerId   String   @db.Uuid
  changedBy String   @db.Uuid
  changedAt DateTime @default(now())
  diff      Json     // Change tracking

  // Relations
  buyer   Buyer @relation(...)
  changer User  @relation(...)
}
```

### Enums

- **City**: `Chandigarh | Mohali | Zirakpur | Panchkula | Other`
- **PropertyType**: `Apartment | Villa | Plot | Office | Retail`
- **BHK**: `Studio | 1 | 2 | 3 | 4`
- **Purpose**: `Buy | Rent`
- **Timeline**: `0-3m | 3-6m | >6m | Exploring`
- **Source**: `Website | Referral | Walk-in | Call | Other`
- **Status**: `New | Qualified | Contacted | Visited | Negotiation | Converted | Dropped`

---

## 🎨 UI/UX Design

### Design System

- **Color Palette**: Professional blue and gray theme
- **Typography**: Inter font family for readability
- **Spacing**: Consistent 4px grid system
- **Components**: Reusable component library

### Key Design Principles

1. **Mobile-First**: Responsive design for all screen sizes
2. **Accessibility**: WCAG 2.1 AA compliance
3. **Performance**: Optimized images and lazy loading
4. **Consistency**: Unified design language throughout
5. **User Feedback**: Clear loading states and error messages

### Component Library

```typescript
// Example reusable components
- 📋 BuyerTable      // Data table with sorting/filtering
- 📝 BuyerForm       // Validated form component
- 🏷️ StatusBadge     // Color-coded status indicators
- 📊 BuyerFilters    // Search and filter controls
- 📈 BuyerHistory    // Change history display
- ⚡ LoadingSpinner  // Loading state indicators
```

---

## 🧪 Validation

### Client-Side Validation

```typescript
// Zod schema example
export const CreateBuyerSchema = z
  .object({
    fullName: z.string().min(2).max(80),
    phone: z.string().regex(/^\d{10,15}$/),
    email: z.string().email().optional().or(z.literal("")),
    budgetMax: z.number().optional(),
    budgetMin: z.number().optional(),
  })
  .refine((data) => {
    // Custom validation: budgetMax >= budgetMin
    if (data.budgetMin && data.budgetMax) {
      return data.budgetMax >= data.budgetMin;
    }
    return true;
  });
```

### Server-Side Validation

- **Double Validation**: All client validations repeated on server
- **Database Constraints**: Schema-level validation with Prisma
- **Custom Business Rules**: Complex validation logic in API routes
- **Error Handling**: Structured error responses with field-specific messages

### Validation Rules

- ✅ **Required Fields**: Name, phone, city, property type, purpose, timeline, source
- ✅ **Format Validation**: Email format, phone number format
- ✅ **Length Constraints**: Name (2-80 chars), notes (≤1000 chars)
- ✅ **Business Rules**: BHK required for apartments/villas, budget range validation
- ✅ **Enum Validation**: All enum fields validated against allowed values

---

## 📈 Performance

### Optimization Techniques

- **Server-Side Rendering**: Fast initial page loads
- **Static Generation**: Pre-built pages where possible
- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic route-based code splitting
- **Database Indexing**: Optimized database queries

### Performance Metrics

- **First Contentful Paint**: < 1.5s
- **Largest Contentful Paint**: < 2.5s
- **Cumulative Layout Shift**: < 0.1
- **Time to Interactive**: < 3s

### Monitoring

- **Database Query Optimization**: Prisma query analysis
- **Bundle Analysis**: Regular bundle size monitoring
- **Core Web Vitals**: Performance tracking
- **Error Monitoring**: Comprehensive error tracking

---

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
# - DATABASE_URL
# - NEXTAUTH_SECRET
# - NEXTAUTH_URL
```

### Docker Deployment

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npx prisma generate
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Environment Setup for Production

```bash
# Generate secure secret
openssl rand -base64 32

# Set production environment variables
NEXTAUTH_URL=https://yourdomain.com
NEXTAUTH_SECRET=your-generated-secret
DATABASE_URL=your-production-database-url
```

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the Repository**
2. **Create Feature Branch**: `git checkout -b feature/amazing-feature`
3. **Commit Changes**: `git commit -m 'Add amazing feature'`
4. **Push to Branch**: `git push origin feature/amazing-feature`
5. **Open Pull Request**

### Development Guidelines

- **Code Style**: Follow ESLint and Prettier configuration
- **TypeScript**: Maintain strict type checking
- **Testing**: Add tests for new features
- **Documentation**: Update README for significant changes
- **Commits**: Use conventional commit messages

### Code Quality Standards

```bash
# Run linting
npm run lint

# Run type checking
npm run type-check

# Format code
npm run format

# Run tests
npm run test
```

---

<div align="center">

### 🌟 Built with passion for real estate professionals

**My Home** - Streamlining real estate lead management, one buyer at a time.

[⭐ Star this repo](https://github.com/yourusername/my-home-buyer-leads) • [🐛 Report Bug](https://github.com/yourusername/my-home-buyer-leads/issues) • [💡 Request Feature](https://github.com/yourusername/my-home-buyer-leads/issues)

</div>
