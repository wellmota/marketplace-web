import { useSearchParams } from 'react-router-dom'
import { useCallback } from 'react'
import type { ProductFilters } from '../types'

export const useQueryParams = () => {
  const [searchParams, setSearchParams] = useSearchParams()

  const getFilters = (): ProductFilters => {
    return {
      search: searchParams.get('search') || undefined,
      status: (searchParams.get('status') as ProductStatus) || undefined,
    }
  }

  const setFilters = useCallback(
    (filters: Partial<ProductFilters>) => {
      const newSearchParams = new URLSearchParams(searchParams)

      Object.entries(filters).forEach(([key, value]) => {
        if (value) {
          newSearchParams.set(key, value)
        } else {
          newSearchParams.delete(key)
        }
      })

      setSearchParams(newSearchParams)
    },
    [searchParams, setSearchParams]
  )

  const clearFilters = useCallback(() => {
    setSearchParams({})
  }, [setSearchParams])

  return {
    filters: getFilters(),
    setFilters,
    clearFilters,
  }
}

type ProductStatus = 'ACTIVE' | 'SOLD' | 'DISABLED'
