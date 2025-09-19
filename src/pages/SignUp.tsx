import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import { Card } from '../components/Card'
import { FileInput } from '../components/FileInput'
import { Spinner } from '../components/Spinner'

const signUpSchema = z
  .object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
    avatar: z.any().optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  })

type SignUpFormData = z.infer<typeof signUpSchema>

export const SignUp: React.FC = () => {
  const { signUp, isLoading } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [avatar, setAvatar] = useState<File | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  })

  const onSubmit = async (data: SignUpFormData) => {
    try {
      setError('')
      await signUp({
        name: data.name,
        email: data.email,
        password: data.password,
        avatar: avatar || undefined,
      })
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Sign up failed')
    }
  }

  const handleAvatarChange = (files: FileList | null) => {
    if (files && files[0]) {
      setAvatar(files[0])
    }
  }

  if (isLoading) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <Spinner size='lg' />
      </div>
    )
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8'>
      <div className='max-w-md w-full space-y-8'>
        <div>
          <h2 className='mt-6 text-center text-3xl font-extrabold text-gray-900'>
            Create your account
          </h2>
          <p className='mt-2 text-center text-sm text-gray-600'>
            Or{' '}
            <Link
              to='/signin'
              className='font-medium text-indigo-600 hover:text-indigo-500'
            >
              sign in to your existing account
            </Link>
          </p>
        </div>

        <Card>
          <form className='space-y-6' onSubmit={handleSubmit(onSubmit)}>
            {error && (
              <div className='bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md'>
                {error}
              </div>
            )}

            <div className='space-y-1'>
              <label className='block text-sm font-medium text-gray-700'>
                Full name <span className='text-red-500 ml-1'>*</span>
              </label>
              <input
                {...register('name')}
                className='block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
              />
              {errors.name && (
                <p className='text-sm text-red-600'>{errors.name.message}</p>
              )}
            </div>

            <div className='space-y-1'>
              <label className='block text-sm font-medium text-gray-700'>
                Email address <span className='text-red-500 ml-1'>*</span>
              </label>
              <input
                {...register('email')}
                type='email'
                className='block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
              />
              {errors.email && (
                <p className='text-sm text-red-600'>{errors.email.message}</p>
              )}
            </div>

            <div className='space-y-1'>
              <label className='block text-sm font-medium text-gray-700'>
                Password <span className='text-red-500 ml-1'>*</span>
              </label>
              <input
                {...register('password')}
                type='password'
                className='block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
              />
              {errors.password && (
                <p className='text-sm text-red-600'>
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className='space-y-1'>
              <label className='block text-sm font-medium text-gray-700'>
                Confirm password <span className='text-red-500 ml-1'>*</span>
              </label>
              <input
                {...register('confirmPassword')}
                type='password'
                className='block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
              />
              {errors.confirmPassword && (
                <p className='text-sm text-red-600'>
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <FileInput
              label='Profile picture (optional)'
              onChange={handleAvatarChange}
              accept='image/*'
            />

            <div>
              <button
                type='submit'
                disabled={isLoading}
                className='group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {isLoading ? <Spinner size='sm' /> : 'Create account'}
              </button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}
