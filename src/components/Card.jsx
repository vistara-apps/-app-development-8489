import React from 'react'
import { clsx } from 'clsx'

const Card = ({ children, className, variant = 'elevation', ...props }) => {
  return (
    <div
      className={clsx(
        'bg-surface rounded-lg p-lg',
        {
          'shadow-card': variant === 'elevation',
          'border border-gray-700': variant === 'outline',
        },
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card