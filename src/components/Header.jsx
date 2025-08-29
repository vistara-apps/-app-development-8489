import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Bell, User, ChevronDown } from 'lucide-react'

const Header = () => {
  const { user } = useAuth()

  return (
    <header className="bg-surface border-b border-gray-700 px-lg py-md">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading1 text-textPrimary">Agent Management Platform</h2>
          <p className="text-caption text-textSecondary">Deploy and manage thousands of AI agents</p>
        </div>
        
        <div className="flex items-center gap-4">
          <button className="p-2 text-textSecondary hover:text-textPrimary transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 px-3 py-2 bg-gray-700 rounded-md">
            <User className="w-5 h-5 text-textSecondary" />
            <span className="text-body text-textPrimary">{user?.email}</span>
            <ChevronDown className="w-4 h-4 text-textSecondary" />
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header