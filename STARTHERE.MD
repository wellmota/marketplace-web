MBA Marketplace Web — End‑to‑End Build Guide (for Cursor/LLM)

This single file is a complete, reproducible instruction set for a Large Language Model (e.g., Cursor) to scaffold, code, configure, and run the Marketplace (Seller Dashboard) web app end‑to‑end using the provided backend API. Follow steps in order. If a file already exists, overwrite it unless noted.

Backend/API reference: rocketseat-education/mba-marketplace-server (seed user: seller@mba.com / 123456). Use the API docs linked in the challenge brief. Set the base URL via VITE_API_BASE_URL.

⸻

0) Project Goals & Feature Checklist
	•	Public:
	•	Sign up (create user)
	•	Sign in (authenticate) + image upload capability
	•	Authenticated area:
	•	Dashboard page with 4 metrics: sold products, listed products, product views, and a views‑per‑day chart.
	•	Products list: image, status, category, title, price, description.
	•	Filter by search text and status; persist filters in URL query params.
	•	Create product
	•	Edit product (disabled if SOLD or DISABLED; only status can change)
	•	Toggle statuses: mark sold/unsold, disabled/enabled
	•	Upload image for product
	•	Logout

⸻

1) Prereqs
	•	Node 18+
	•	PNPM (preferred) or NPM/Yarn

⸻

2) Scaffold & Dependencies

# Scaffold
pnpm create vite marketplace-web --template react-ts
cd marketplace-web

# Install runtime deps
pnpm add react-router-dom @tanstack/react-query axios zod react-hook-form @hookform/resolvers recharts clsx

# Install styling/tooling
pnpm add -D tailwindcss postcss autoprefixer @types/node
npx tailwindcss init -p

Create .env.local:

# Adjust base URL to your running API
echo 'VITE_API_BASE_URL="http://localhost:3333"' >> .env.local

If backend provides a different URL, replace accordingly (e.g., a deployed API).

⸻

3) Tailwind Setup

tailwind.config.js

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
}

src/index.css (replace contents)

@tailwind base;
@tailwind components;
@tailwind utilities;

/* App primitives */
:root {
  --bg: 255 255 255;
}
html,body,#root { height: 100%; }
body { @apply bg-gray-50 text-gray-900; }
a { @apply text-indigo-600 hover:underline; }

src/main.tsx

import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

const qc = new QueryClient()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={qc}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
)


⸻

4) Project Structure

src/
  App.tsx
  lib/
    api.ts
    storage.ts
  routes/
    ProtectedRoute.tsx
  context/
    AuthContext.tsx
  hooks/
    useQueryParams.ts
  pages/
    SignIn.tsx
    SignUp.tsx
    Dashboard.tsx
    ProductsList.tsx
    ProductForm.tsx
    NotFound.tsx
  components/
    Layout.tsx
    TopBar.tsx
    Card.tsx
    StatusBadge.tsx
    ConfirmDialog.tsx
    FileInput.tsx
    TextField.tsx
    Select.tsx
    Spinner.tsx
  types/
    index.ts

Create all files below.

⸻

5) API Client & Auth Utilities

src/lib/storage.ts

export const tokenKey = 'mba.token'
export const getToken = () => localStorage.getItem(tokenKey)
export const setToken = (t: string) => localStorage.setItem(tokenKey, t)
export const clearToken = () => localStorage.removeItem(tokenKey)

src/lib/api.ts

import axios from 'axios'
import { getToken