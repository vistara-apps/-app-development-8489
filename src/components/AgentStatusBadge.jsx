import React from 'react'
import { clsx } from 'clsx'

const AgentStatusBadge = ({ status, className }) => {
  const variants = {
    running: 'bg-green-500/20 text-green-400 border-green-500/30',
    stopped: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
    error: 'bg-red-500/20 text-red-400 border-red-500/30',
    pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  }

  return (
    <span
      className={clsx(
        'inline-flex items-center px-2 py-1 rounded-md text-xs font-medium border',
        variants[status] || variants.stopped,
        className
      )}
    >
      <div className="w-2 h-2 rounded-full bg-current mr-1" />
      {status}
    </span>
  )
}

export default AgentStatusBadge