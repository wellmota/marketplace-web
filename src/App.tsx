import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import { ProtectedRoute } from './routes/ProtectedRoute'
import { SignIn } from './pages/SignIn'
import { SignUp } from './pages/SignUp'
import { Dashboard } from './pages/Dashboard'
import { ProductsList } from './pages/ProductsList'
import { ProductForm } from './pages/ProductForm'
import { NotFound } from './pages/NotFound'

const AppRoutes: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600'></div>
      </div>
    )
  }

  return (
    <Routes>
      {/* Public routes */}
      <Route
        path='/signin'
        element={
          isAuthenticated ? <Navigate to='/dashboard' replace /> : <SignIn />
        }
      />
      <Route
        path='/signup'
        element={
          isAuthenticated ? <Navigate to='/dashboard' replace /> : <SignUp />
        }
      />

      {/* Protected routes */}
      <Route
        path='/dashboard'
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path='/products'
        element={
          <ProtectedRoute>
            <ProductsList />
          </ProtectedRoute>
        }
      />
      <Route
        path='/products/new'
        element={
          <ProtectedRoute>
            <ProductForm />
          </ProtectedRoute>
        }
      />
      <Route
        path='/products/:id/edit'
        element={
          <ProtectedRoute>
            <ProductForm />
          </ProtectedRoute>
        }
      />

      {/* Default redirects */}
      <Route
        path='/'
        element={
          <Navigate to={isAuthenticated ? '/dashboard' : '/signin'} replace />
        }
      />

      {/* 404 */}
      <Route path='*' element={<NotFound />} />
    </Routes>
  )
}

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}

export default App
