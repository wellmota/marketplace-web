import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export const TopBar: React.FC = () => {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleSignOut = () => {
    signOut()
    navigate('/signin')
  }

  return (
    <header className='bg-white shadow-sm border-b border-gray-200'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='flex justify-between items-center h-16'>
          <div className='flex items-center'>
            <h1 className='text-xl font-semibold text-gray-900'>
              Marketplace Dashboard
            </h1>
          </div>

          <div className='flex items-center space-x-4'>
            {user && (
              <div className='flex items-center space-x-3'>
                {user.avatar && (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className='h-8 w-8 rounded-full'
                  />
                )}
                <span className='text-sm font-medium text-gray-700'>
                  {user.name}
                </span>
                <button
                  onClick={handleSignOut}
                  className='text-sm text-gray-500 hover:text-gray-700'
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
