# Marketplace Web Application

A modern React-based marketplace seller dashboard built with TypeScript, Tailwind CSS, and React Query.

## Features

### Public Features

- User registration with profile picture upload
- User authentication and login
- Responsive design

### Authenticated Features

- **Dashboard**: Overview with key metrics and charts
  - Products sold count
  - Listed products count
  - Total views
  - Views per day chart
- **Products Management**:
  - View all products with filtering and search
  - Create new products with image upload
  - Edit existing products
  - Toggle product status (Active/Sold/Disabled)
  - Delete products
- **User Profile**: View and manage user information

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Query (@tanstack/react-query)
- **Routing**: React Router DOM
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts
- **Build Tool**: Vite
- **Package Manager**: pnpm

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (preferred) or npm/yarn

### Installation

1. Clone the repository
2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Set up environment variables:

   ```bash
   cp .env.local.example .env.local
   ```

   Update `VITE_API_BASE_URL` to point to your backend API.

4. Start the development server:

   ```bash
   pnpm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

### Building for Production

```bash
pnpm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable UI components
├── context/            # React context providers
├── hooks/              # Custom React hooks
├── lib/                # API client and utilities
├── pages/              # Application pages
├── routes/             # Route components
└── types/              # TypeScript type definitions
```

## API Integration

The application expects a backend API with the following endpoints:

- `POST /auth/signin` - User authentication
- `POST /auth/signup` - User registration
- `GET /auth/profile` - Get user profile
- `GET /products` - List products with filtering
- `POST /products` - Create product
- `PUT /products/:id` - Update product
- `DELETE /products/:id` - Delete product
- `PATCH /products/:id/status` - Update product status
- `GET /dashboard/metrics` - Dashboard metrics
- `GET /dashboard/views-chart` - Views chart data

## Development

The project uses:

- TypeScript for type safety
- ESLint for code linting
- Prettier for code formatting
- Tailwind CSS for styling

## License

This project is part of the MBA Marketplace challenge.
