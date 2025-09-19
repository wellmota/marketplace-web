import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { productsApi } from '../lib/api'
import { Layout } from '../components/Layout'
import { Card } from '../components/Card'
import { TextField } from '../components/TextField'
import { Select } from '../components/Select'
import { StatusBadge } from '../components/StatusBadge'
import { Spinner } from '../components/Spinner'
import { ConfirmDialog } from '../components/ConfirmDialog'
import { useQueryParams } from '../hooks/useQueryParams'
import type { Product, ProductStatus } from '../types'

export const ProductsList: React.FC = () => {
  const navigate = useNavigate()
  const { filters, setFilters, clearFilters } = useQueryParams()
  const [deleteProductId, setDeleteProductId] = useState<string | null>(null)

  const {
    data: products,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ['products', filters],
    queryFn: () =>
      productsApi.getProducts(filters).then((res) => res.data as Product[]),
  })

  const handleSearchChange = (value: string) => {
    setFilters({ search: value || undefined })
  }

  const handleStatusChange = (value: string) => {
    setFilters({ status: (value as ProductStatus) || undefined })
  }

  const handleDelete = async (id: string) => {
    try {
      await productsApi.deleteProduct(id)
      refetch()
      setDeleteProductId(null)
    } catch (error) {
      console.error('Failed to delete product:', error)
    }
  }

  const handleStatusUpdate = async (id: string, status: ProductStatus) => {
    try {
      await productsApi.updateProductStatus(id, status)
      refetch()
    } catch (error) {
      console.error('Failed to update product status:', error)
    }
  }

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'ACTIVE', label: 'Active' },
    { value: 'SOLD', label: 'Sold' },
    { value: 'DISABLED', label: 'Disabled' },
  ]

  if (isLoading) {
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
        <div className='flex justify-between items-center'>
          <div>
            <h1 className='text-2xl font-bold text-gray-900'>Products</h1>
            <p className='mt-1 text-sm text-gray-500'>
              Manage your product listings
            </p>
          </div>
          <button
            onClick={() => navigate('/products/new')}
            className='inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
          >
            Add Product
          </button>
        </div>

        {/* Filters */}
        <Card>
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>
            <TextField
              label='Search products'
              value={filters.search || ''}
              onChange={handleSearchChange}
              placeholder='Search by title or description...'
            />
            <Select
              label='Status'
              value={filters.status || ''}
              onChange={handleStatusChange}
              options={statusOptions}
            />
            <div className='flex items-end'>
              <button
                onClick={clearFilters}
                className='w-full px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
              >
                Clear Filters
              </button>
            </div>
          </div>
        </Card>

        {/* Products Grid */}
        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {products?.map((product) => (
            <Card key={product.id} className='overflow-hidden'>
              <div className='aspect-w-16 aspect-h-9'>
                {product.images && product.images.length > 0 ? (
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className='w-full h-48 object-cover'
                  />
                ) : (
                  <div className='w-full h-48 bg-gray-200 flex items-center justify-center'>
                    <span className='text-gray-400'>No image</span>
                  </div>
                )}
              </div>

              <div className='p-4'>
                <div className='flex items-center justify-between mb-2'>
                  <StatusBadge status={product.status} />
                  <span className='text-sm text-gray-500'>
                    {product.views} views
                  </span>
                </div>

                <h3 className='text-lg font-medium text-gray-900 mb-1'>
                  {product.title}
                </h3>

                <p className='text-sm text-gray-600 mb-2 line-clamp-2'>
                  {product.description}
                </p>

                <div className='flex items-center justify-between mb-3'>
                  <span className='text-sm text-gray-500'>
                    {product.category}
                  </span>
                  <span className='text-lg font-semibold text-gray-900'>
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                <div className='flex space-x-2'>
                  <button
                    onClick={() => navigate(`/products/${product.id}/edit`)}
                    disabled={
                      product.status === 'SOLD' || product.status === 'DISABLED'
                    }
                    className='flex-1 px-3 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-md hover:bg-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed'
                  >
                    Edit
                  </button>

                  {product.status === 'ACTIVE' ? (
                    <button
                      onClick={() => handleStatusUpdate(product.id, 'SOLD')}
                      className='px-3 py-2 text-sm font-medium text-green-600 bg-green-50 rounded-md hover:bg-green-100'
                    >
                      Mark Sold
                    </button>
                  ) : product.status === 'SOLD' ? (
                    <button
                      onClick={() => handleStatusUpdate(product.id, 'ACTIVE')}
                      className='px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-md hover:bg-blue-100'
                    >
                      Mark Unsold
                    </button>
                  ) : (
                    <button
                      onClick={() => handleStatusUpdate(product.id, 'ACTIVE')}
                      className='px-3 py-2 text-sm font-medium text-indigo-600 bg-indigo-50 rounded-md hover:bg-indigo-100'
                    >
                      Enable
                    </button>
                  )}

                  <button
                    onClick={() => setDeleteProductId(product.id)}
                    className='px-3 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-md hover:bg-red-100'
                  >
                    Delete
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {products?.length === 0 && (
          <Card>
            <div className='text-center py-12'>
              <svg
                className='mx-auto h-12 w-12 text-gray-400'
                fill='none'
                viewBox='0 0 24 24'
                stroke='currentColor'
              >
                <path
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  strokeWidth={2}
                  d='M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4'
                />
              </svg>
              <h3 className='mt-2 text-sm font-medium text-gray-900'>
                No products found
              </h3>
              <p className='mt-1 text-sm text-gray-500'>
                Get started by creating a new product.
              </p>
              <div className='mt-6'>
                <button
                  onClick={() => navigate('/products/new')}
                  className='inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700'
                >
                  Add Product
                </button>
              </div>
            </div>
          </Card>
        )}
      </div>

      <ConfirmDialog
        isOpen={!!deleteProductId}
        onClose={() => setDeleteProductId(null)}
        onConfirm={() => deleteProductId && handleDelete(deleteProductId)}
        title='Delete Product'
        message='Are you sure you want to delete this product? This action cannot be undone.'
        confirmText='Delete'
        variant='danger'
      />
    </Layout>
  )
}
