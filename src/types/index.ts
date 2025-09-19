export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  createdAt: string
  updatedAt: string
}

export interface Product {
  id: string
  title: string
  description: string
  price: number
  category: string
  status: 'ACTIVE' | 'SOLD' | 'DISABLED'
  images: string[]
  views: number
  userId: string
  createdAt: string
  updatedAt: string
}

export interface ProductFormData {
  title: string
  description: string
  price: number
  category: string
  images?: File[]
}

export interface DashboardMetrics {
  soldProducts: number
  listedProducts: number
  totalViews: number
  viewsPerDay: Array<{
    date: string
    views: number
  }>
}

export interface AuthResponse {
  token: string
  user: User
}

export interface ApiError {
  message: string
  statusCode: number
}

export type ProductStatus = 'ACTIVE' | 'SOLD' | 'DISABLED'

export interface ProductFilters {
  search?: string
  status?: ProductStatus
}
