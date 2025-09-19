import React from 'react'
import clsx from 'clsx'

interface FileInputProps {
  label: string
  onChange: (files: FileList | null) => void
  accept?: string
  multiple?: boolean
  error?: string
  required?: boolean
  disabled?: boolean
  className?: string
}

export const FileInput: React.FC<FileInputProps> = ({
  label,
  onChange,
  accept = 'image/*',
  multiple = false,
  error,
  required = false,
  disabled = false,
  className,
}) => {
  return (
    <div className={clsx('space-y-1', className)}>
      <label className='block text-sm font-medium text-gray-700'>
        {label}
        {required && <span className='text-red-500 ml-1'>*</span>}
      </label>
      <div className='relative'>
        <input
          type='file'
          onChange={(e) => onChange(e.target.files)}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className={clsx(
            'block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100',
            error ? 'border-red-300 text-red-900' : 'border-gray-300',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        />
      </div>
      {error && <p className='text-sm text-red-600'>{error}</p>}
    </div>
  )
}
