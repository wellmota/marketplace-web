import React, { createContext, useContext, useEffect, useState } from 'react'
import type { User, AuthResponse } from '../types'
import { authApi } from '../lib/api'
import { getToken, setToken, clearToken } from '../lib/storage'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signUp: (data: {
    name: string
    email: string
    password: string
    avatar?: File
  }) => Promise<void>
  signOut: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initAuth = async () => {
      const token = getToken()
      if (token) {
        try {
          const response = await authApi.getProfile()
          setUser(response.data)
        } catch (error) {
          clearToken()
        }
      }
      setIsLoading(false)
    }

    initAuth()
  }, [])

  const signIn = async (email: string, password: string) => {
    const response = await authApi.signIn(email, password)
    const { token, user: userData } = response.data as AuthResponse
    setToken(token)
    setUser(userData)
  }

  const signUp = async (data: {
    name: string
    email: string
    password: string
    avatar?: File
  }) => {
    const response = await authApi.signUp(data)
    const { token, user: userData } = response.data as AuthResponse
    setToken(token)
    setUser(userData)
  }

  const signOut = () => {
    clearToken()
    setUser(null)
  }

  const isAuthenticated = !!user

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        signIn,
        signUp,
        signOut,
        isAuthenticated,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
