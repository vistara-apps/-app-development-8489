import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Agents from './pages/Agents'
import Templates from './pages/Templates'
import Workflows from './pages/Workflows'
import Analytics from './pages/Analytics'
import Settings from './pages/Settings'
import { AuthProvider } from './contexts/AuthContext'
import { DataProvider } from './contexts/DataContext'

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/agents" element={<Agents />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/workflows" element={<Workflows />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Layout>
      </DataProvider>
    </AuthProvider>
  )
}

export default App