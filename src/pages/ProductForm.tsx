import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate, useParams } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { productsApi } from '../lib/api'
import { Layout } from '../components/Layout'
import { Card } from '../components/Card'
import { FileInput } from '../components/FileInput'
import { Spinner } from '../components/Spinner'
import type { Product } from '../types'

const productSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  category: z.string().min(1, 'Category is required'),
})

type ProductFormValues = z.infer<typeof productSchema>

const categories = [
  { value: 'electronics', label: 'Electronics' },
  { value: 'clothing', label: 'Clothing' },
  { value: 'home', label: 'Home & Garden' },
  { value: 'sports', label: 'Sports' },
  { value: 'books', label: 'Books' },
  { value: 'toys', label: 'Toys' },
  { value: 'automotive', label: 'Automotive' },
  { value: 'other', label: 'Other' },
]

export const ProductForm: React.FC = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const queryClient = useQueryClient()
  const isEdit = !!id
  const [images, setImages] = useState<File[]>([])
  const [existingImages, setExistingImages] = useState<string[]>([])

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
  })

  const { data: product, isLoading: productLoading } = useQuery({
    queryKey: ['product', id],
    queryFn: () =>
      productsApi.getProduct(id!).then((res) => res.data as Product),
    enabled: isEdit,
  })

  const createMutation = useMutation({
    mutationFn: (data: FormData) => productsApi.createProduct(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      navigate('/products')
    },
  })

  const updateMutation = useMutation({
    mutationFn: (data: FormData) => productsApi.updateProduct(id!, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
      queryClient.invalidateQueries({ queryKey: ['product', id] })
      navigate('/products')
    },
  })

  useEffect(() => {
    if (product) {
      setValue('title', product.title)
      setValue('description', product.description)
      setValue('price', product.price)
      setValue('category', product.category)
      setExistingImages(product.images || [])
    }
  }, [product, setValue])

  const handleImageChange = (files: FileList | null) => {
    if (files) {
      setImages(Array.from(files))
    }
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const removeExistingImage = (index: number) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index))
  }

  const onSubmit = async (data: ProductFormValues) => {
    const formData = new FormData()
    formData.append('title', data.title)
    formData.append('description', data.description)
    formData.append('price', data.price.toString())
    formData.append('category', data.category)

    // Add new images
    images.forEach((image) => {
      formData.append('images', image)
    })

    // Add existing images
    existingImages.forEach((image) => {
      formData.append('existingImages', image)
    })

    if (isEdit) {
      updateMutation.mutate(formData)
    } else {
      createMutation.mutate(formData)
    }
  }

  const isLoading =
    productLoading || createMutation.isPending || updateMutation.isPending
  const error = createMutation.error || updateMutation.error

  if (productLoading) {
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
      <div className='max-w-2xl mx-auto'>
        <div className='mb-6'>
          <h1 className='text-2xl font-bold text-gray-900'>
            {isEdit ? 'Edit Product' : 'Create Product'}
          </h1>
          <p className='mt-1 text-sm text-gray-500'>
            {isEdit
              ? 'Update your product information'
              : 'Add a new product to your marketplace'}
          </p>
        </div>

        <Card>
          <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
            {error && (
              <div className='bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md'>
                {(error as any)?.response?.data?.message || 'An error occurred'}
              </div>
            )}

            <div className='space-y-1'>
              <label className='block text-sm font-medium text-gray-700'>
                Product Title <span className='text-red-500 ml-1'>*</span>
              </label>
              <input
                {...register('title')}
                className='block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
              />
              {errors.title && (
                <p className='text-sm text-red-600'>{errors.title.message}</p>
              )}
            </div>

            <div className='space-y-1'>
              <label className='block text-sm font-medium text-gray-700'>
                Description <span className='text-red-500 ml-1'>*</span>
              </label>
              <textarea
                {...register('description')}
                rows={3}
                className='block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
              />
              {errors.description && (
                <p className='text-sm text-red-600'>
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className='grid grid-cols-1 gap-6 sm:grid-cols-2'>
              <div className='space-y-1'>
                <label className='block text-sm font-medium text-gray-700'>
                  Price <span className='text-red-500 ml-1'>*</span>
                </label>
                <input
                  {...register('price', { valueAsNumber: true })}
                  type='number'
                  step='0.01'
                  min='0'
                  className='block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                />
                {errors.price && (
                  <p className='text-sm text-red-600'>{errors.price.message}</p>
                )}
              </div>

              <div className='space-y-1'>
                <label className='block text-sm font-medium text-gray-700'>
                  Category <span className='text-red-500 ml-1'>*</span>
                </label>
                <select
                  {...register('category')}
                  className='block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
                >
                  <option value=''>Select a category</option>
                  {categories.map((category) => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
                {errors.category && (
                  <p className='text-sm text-red-600'>
                    {errors.category.message}
                  </p>
                )}
              </div>
            </div>

            <FileInput
              label='Product Images'
              onChange={handleImageChange}
              accept='image/*'
              multiple
            />

            {/* New Images Preview */}
            {images.length > 0 && (
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  New Images Preview
                </label>
                <div className='grid grid-cols-2 gap-4 sm:grid-cols-3'>
                  {images.map((image, index) => (
                    <div key={index} className='relative'>
                      <img
                        src={URL.createObjectURL(image)}
                        alt={`Preview ${index + 1}`}
                        className='w-full h-32 object-cover rounded-md'
                      />
                      <button
                        type='button'
                        onClick={() => removeImage(index)}
                        className='absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600'
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Existing Images */}
            {existingImages.length > 0 && (
              <div>
                <label className='block text-sm font-medium text-gray-700 mb-2'>
                  Current Images
                </label>
                <div className='grid grid-cols-2 gap-4 sm:grid-cols-3'>
                  {existingImages.map((image, index) => (
                    <div key={index} className='relative'>
                      <img
                        src={image}
                        alt={`Current ${index + 1}`}
                        className='w-full h-32 object-cover rounded-md'
                      />
                      <button
                        type='button'
                        onClick={() => removeExistingImage(index)}
                        className='absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600'
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className='flex justify-end space-x-3'>
              <button
                type='button'
                onClick={() => navigate('/products')}
                className='px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500'
              >
                Cancel
              </button>
              <button
                type='submit'
                disabled={isLoading}
                className='px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {isLoading ? (
                  <Spinner size='sm' />
                ) : isEdit ? (
                  'Update Product'
                ) : (
                  'Create Product'
                )}
              </button>
            </div>
          </form>
        </Card>
      </div>
    </Layout>
  )
}
