import React from 'react'
import clsx from 'clsx'
import type { ProductStatus } from '../types'

interface StatusBadgeProps {
  status: ProductStatus
  className?: string
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  className,
}) => {
  const statusConfig = {
    ACTIVE: {
      label: 'Active',
      className: 'bg-green-100 text-green-800',
    },
    SOLD: {
      label: 'Sold',
      className: 'bg-blue-100 text-blue-800',
    },
    DISABLED: {
      label: 'Disabled',
      className: 'bg-gray-100 text-gray-800',
    },
  }

  const config = statusConfig[status]

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  )
}
