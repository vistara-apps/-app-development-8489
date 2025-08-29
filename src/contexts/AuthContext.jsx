import React, { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate authentication check
    setTimeout(() => {
      setUser({
        userId: '1',
        email: 'demo@parallelai.com',
        subscriptionPlan: 'enterprise',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      })
      setLoading(false)
    }, 1000)
  }, [])

  const login = async (email, password) => {
    // Simulate login
    setUser({
      userId: '1',
      email,
      subscriptionPlan: 'enterprise',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    })
    return true
  }

  const logout = () => {
    setUser(null)
  }

  const value = {
    user,
    login,
    logout,
    loading
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}