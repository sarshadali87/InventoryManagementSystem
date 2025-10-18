# SmartStock - AI-Powered Inventory Management System

## Overview
SmartStock is a modern, full-stack inventory management application with AI-powered insights, demand forecasting, and automated reorder suggestions. Built with React, Express, PostgreSQL, and OpenAI GPT-5.

## Purpose
Enables businesses to:
- Track and manage inventory with real-time updates
- Monitor stock levels with automatic low-stock alerts
- Manage suppliers and purchase orders
- Process sales and generate invoices
- View analytics and trends with interactive dashboards
- Get AI-powered insights and recommendations
- Forecast demand based on historical data

## Current State
✅ **Completed MVP Features:**
1. **User Authentication**: Replit Auth with role-based access control (Admin, Manager, Staff)
2. **Inventory Management**: Full CRUD operations for products with SKU, category, supplier tracking
3. **Supplier Management**: Complete supplier database with contact information
4. **Sales Module**: Invoice generation with line items and inventory deduction
5. **Analytics Dashboard**: Real-time charts showing revenue trends, top products, category performance
6. **AI Chatbot**: Natural language queries powered by OpenAI GPT-5
7. **Dashboard**: Overview with KPI cards, low stock alerts, recent sales
8. **Dark/Light Mode**: Theme toggle with persistent storage

## Recent Changes (October 18, 2025)
- Created complete database schema with Drizzle ORM (products, suppliers, sales, inventory movements)
- Implemented all backend API endpoints with proper validation
- Built comprehensive React frontend with Shadcn UI components
- Integrated OpenAI GPT-5 for AI assistant functionality
- Set up Replit Auth for secure user authentication
- Created responsive sidebar navigation
- Implemented real-time stock updates on sales
- Added analytics with Recharts visualizations

## User Preferences
- **Design System**: Professional enterprise UI following Carbon Design principles
- **Color Scheme**: Dark mode primary with blue accents, professional palette
- **Typography**: Inter for UI, JetBrains Mono for code/data
- **Layout**: Sidebar navigation, dashboard-first approach
- **Data Display**: Tables with search/filter, interactive charts

## Project Architecture

### Frontend (`client/src/`)
- **Components**: Reusable UI components (Shadcn + custom)
- **Pages**: Dashboard, Inventory, Suppliers, Sales, Analytics, AI Chat, Settings
- **Hooks**: `useAuth` for authentication state
- **Theme**: Dark/light mode with ThemeProvider
- **Routing**: Wouter for client-side routing
- **State**: TanStack Query for server state management

### Backend (`server/`)
- **Routes**: Express API endpoints with authentication middleware
- **Storage**: Database operations using Drizzle ORM
- **Auth**: Replit Auth with session management
- **AI Integration**: OpenAI GPT-5 for chatbot and insights

### Database Schema
- `users`: User profiles with roles
- `products`: Inventory items with SKU, pricing, quantities
- `suppliers`: Supplier information
- `sales` & `sales_items`: Transaction records
- `purchase_orders` & `purchase_order_items`: Procurement tracking
- `inventory_movements`: Stock movement history
- `sessions`: Authentication sessions

## Tech Stack
- **Frontend**: React 18, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL (Neon), Drizzle ORM
- **Auth**: Replit Auth (OpenID Connect)
- **AI**: OpenAI GPT-5
- **Charts**: Recharts
- **Forms**: React Hook Form + Zod validation

## Environment Variables
- `DATABASE_URL`: PostgreSQL connection string
- `OPENAI_API_KEY`: OpenAI API key for AI features
- `SESSION_SECRET`: Session encryption secret
- `REPLIT_DOMAINS`: Domains for auth callback

## Key Features

### 1. Inventory Management
- Add/edit/delete products with full details
- SKU-based tracking
- Category organization
- Low stock monitoring and alerts
- Search and filter capabilities
- Supplier linking

### 2. AI Assistant
- Natural language inventory queries
- Stock level analysis
- Reorder suggestions
- Demand forecasting
- Trend identification

### 3. Analytics
- Revenue tracking and trends
- Sales by category
- Top-selling products
- Stock value distribution
- Interactive visualizations

### 4. Sales Processing
- Create invoices with multiple line items
- Customer information tracking
- Payment status management
- Automatic inventory deduction
- Recent sales history

### 5. Role-Based Access
- **Admin**: Full access to all features
- **Manager**: Access to inventory, suppliers, analytics, sales
- **Staff**: Access to dashboard, inventory, sales

## API Endpoints

### Authentication
- `GET /api/auth/user` - Get current user
- `GET /api/login` - Initiate login
- `GET /api/logout` - Sign out

### Products
- `GET /api/products` - List all products
- `GET /api/products/low-stock` - Get low stock items
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Suppliers
- `GET /api/suppliers` - List suppliers
- `POST /api/suppliers` - Create supplier
- `PUT /api/suppliers/:id` - Update supplier
- `DELETE /api/suppliers/:id` - Delete supplier

### Sales
- `GET /api/sales` - List all sales
- `GET /api/sales/recent` - Get recent sales
- `POST /api/sales` - Create sale with items

### Analytics
- `GET /api/dashboard/stats` - Dashboard statistics
- `GET /api/analytics` - Analytics data

### AI
- `POST /api/ai/chat` - Chat with AI assistant
- `GET /api/ai/suggestions` - Get AI recommendations

## Navigation Structure
- Dashboard (/) - Overview and KPIs
- Inventory (/inventory) - Product management
- Suppliers (/suppliers) - Supplier management
- Sales (/sales) - Sales and invoices
- Analytics (/analytics) - Reports and charts
- AI Chat (/ai-chat) - AI assistant
- Settings (/settings) - User profile and logout

## Design Tokens
- Primary: Professional blue (210° hue)
- Success: Green for stock available
- Warning: Amber for low stock alerts
- Danger: Red for critical alerts
- Accent: Purple for AI features
- Border radius: 0.375rem (md)
- Spacing: 4, 6, 8 units for padding/gaps

## Development Notes
- Frontend runs on Vite dev server
- Backend serves both API and frontend
- Single port (5000) for both services
- Database migrations via `npm run db:push`
- Dark mode is default theme
- All forms use Zod validation
- AI features require OPENAI_API_KEY

## Future Enhancements (Not Yet Implemented)
- Barcode/QR code scanning
- CSV import/export functionality
- Email/SMS notifications
- Multi-branch inventory tracking
- Purchase order management UI
- Advanced demand forecasting algorithms
- Integration with accounting tools
- PDF report generation
