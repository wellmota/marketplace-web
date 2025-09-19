import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { dashboardApi } from '../lib/api'
import { Layout } from '../components/Layout'
import { Card } from '../components/Card'
import { Spinner } from '../components/Spinner'
import type { DashboardMetrics } from '../types'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

export const Dashboard: React.FC = () => {
  const { data: metrics, isLoading: metricsLoading } = useQuery({
    queryKey: ['dashboard-metrics'],
    queryFn: () =>
      dashboardApi.getMetrics().then((res) => res.data as DashboardMetrics),
  })

  const { data: viewsChart, isLoading: chartLoading } = useQuery({
    queryKey: ['dashboard-views-chart'],
    queryFn: () => dashboardApi.getViewsChart().then((res) => res.data),
  })

  if (metricsLoading || chartLoading) {
    return (
      <Layout>
        <div className='flex items-center justify-center h-64'>
          <Spinner size='lg' />
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className='space-y-6'>
        <div>
          <h1 className='text-2xl font-bold text-gray-900'>Dashboard</h1>
          <p className='mt-1 text-sm text-gray-500'>
            Overview of your marketplace performance
          </p>
        </div>

        {/* Metrics Cards */}
        <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          <Card>
            <div className='flex items-center'>
              <div className='flex-shrink-0'>
                <div className='w-8 h-8 bg-green-100 rounded-md flex items-center justify-center'>
                  <svg
                    className='w-5 h-5 text-green-600'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z'
                      clipRule='evenodd'
                    />
                  </svg>
                </div>
              </div>
              <div className='ml-5 w-0 flex-1'>
                <dl>
                  <dt className='text-sm font-medium text-gray-500 truncate'>
                    Products Sold
                  </dt>
                  <dd className='text-lg font-medium text-gray-900'>
                    {metrics?.soldProducts || 0}
                  </dd>
                </dl>
              </div>
            </div>
          </Card>

          <Card>
            <div className='flex items-center'>
              <div className='flex-shrink-0'>
                <div className='w-8 h-8 bg-blue-100 rounded-md flex items-center justify-center'>
                  <svg
                    className='w-5 h-5 text-blue-600'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path
                      fillRule='evenodd'
                      d='M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h12a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm2 2a1 1 0 000 2h6a1 1 0 100-2H5z'
                      clipRule='evenodd'
                    />
                  </svg>
                </div>
              </div>
              <div className='ml-5 w-0 flex-1'>
                <dl>
                  <dt className='text-sm font-medium text-gray-500 truncate'>
                    Listed Products
                  </dt>
                  <dd className='text-lg font-medium text-gray-900'>
                    {metrics?.listedProducts || 0}
                  </dd>
                </dl>
              </div>
            </div>
          </Card>

          <Card>
            <div className='flex items-center'>
              <div className='flex-shrink-0'>
                <div className='w-8 h-8 bg-purple-100 rounded-md flex items-center justify-center'>
                  <svg
                    className='w-5 h-5 text-purple-600'
                    fill='currentColor'
                    viewBox='0 0 20 20'
                  >
                    <path d='M10 12a2 2 0 100-4 2 2 0 000 4z' />
                    <path
                      fillRule='evenodd'
                      d='M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z'
                      clipRule='evenodd'
                    />
                  </svg>
                </div>
              </div>
              <div className='ml-5 w-0 flex-1'>
                <dl>
                  <dt className='text-sm font-medium text-gray-500 truncate'>
                    Total Views
                  </dt>
                  <dd className='text-lg font-medium text-gray-900'>
                    {metrics?.totalViews || 0}
                  </dd>
                </dl>
              </div>
            </div>
          </Card>
        </div>

        {/* Views Chart */}
        <Card>
          <div className='px-4 py-5 sm:p-6'>
            <h3 className='text-lg leading-6 font-medium text-gray-900 mb-4'>
              Views per Day
            </h3>
            <div className='h-64'>
              <ResponsiveContainer width='100%' height='100%'>
                <LineChart data={viewsChart || []}>
                  <CartesianGrid strokeDasharray='3 3' />
                  <XAxis
                    dataKey='date'
                    tick={{ fontSize: 12 }}
                    tickFormatter={(value) =>
                      new Date(value).toLocaleDateString()
                    }
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    labelFormatter={(value) =>
                      new Date(value).toLocaleDateString()
                    }
                    formatter={(value) => [value, 'Views']}
                  />
                  <Line
                    type='monotone'
                    dataKey='views'
                    stroke='#4F46E5'
                    strokeWidth={2}
                    dot={{ fill: '#4F46E5', strokeWidth: 2, r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  )
}
