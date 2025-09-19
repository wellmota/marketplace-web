import React from 'react'
import { Link } from 'react-router-dom'
import { Layout } from '../components/Layout'

export const NotFound: React.FC = () => {
  return (
    <Layout>
      <div className='min-h-96 flex items-center justify-center'>
        <div className='text-center'>
          <h1 className='text-6xl font-bold text-gray-900'>404</h1>
          <h2 className='mt-4 text-2xl font-semibold text-gray-700'>
            Page not found
          </h2>
          <p className='mt-2 text-gray-500'>
            Sorry, we couldn't find the page you're looking for.
          </p>
          <div className='mt-6'>
            <Link
              to='/dashboard'
              className='inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
            >
              Go back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  )
}
