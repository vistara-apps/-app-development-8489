import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import Card from '../components/Card'
import DataTable from '../components/DataTable'
import AgentStatusBadge from '../components/AgentStatusBadge'
import { Bot, Play, Pause, Trash2, Settings, Plus } from 'lucide-react'
import AgentDeployModal from '../components/AgentDeployModal'

const Agents = () => {
  const { agents, loading, updateAgent, deleteAgent } = useData()
  const [showDeployModal, setShowDeployModal] = useState(false)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-textSecondary">Loading agents...</div>
      </div>
    )
  }

  const handleStartAgent = (agentId) => {
    updateAgent(agentId, { status: 'running' })
  }

  const handleStopAgent = (agentId) => {
    updateAgent(agentId, { status: 'stopped' })
  }

  const handleDeleteAgent = (agentId) => {
    if (confirm('Are you sure you want to delete this agent?')) {
      deleteAgent(agentId)
    }
  }

  const columns = [
    {
      key: 'name',
      label: 'Name',
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-primary" />
          <span className="font-medium">{value}</span>
        </div>
      )
    },
    {
      key: 'industryTemplate',
      label: 'Industry',
      render: (value) => <span className="capitalize">{value}</span>
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => <AgentStatusBadge status={value} />
    },
    {
      key: 'performanceMetrics',
      label: 'Documents',
      render: (value) => value.documentsProcessed.toLocaleString()
    },
    {
      key: 'performanceMetrics',
      label: 'Accuracy',
      render: (value) => `${(value.accuracy * 100).toFixed(1)}%`
    },
    {
      key: 'performanceMetrics',
      label: 'Avg Time',
      render: (value) => `${value.averageProcessingTime.toFixed(1)}s`
    },
    {
      key: 'createdAt',
      label: 'Created',
      render: (value) => new Date(value).toLocaleDateString()
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (_, row) => (
        <div className="flex items-center gap-2">
          {row.status === 'running' ? (
            <button
              onClick={() => handleStopAgent(row.agentId)}
              className="p-1 text-yellow-400 hover:text-yellow-300 transition-colors"
              title="Stop Agent"
            >
              <Pause className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => handleStartAgent(row.agentId)}
              className="p-1 text-green-400 hover:text-green-300 transition-colors"
              title="Start Agent"
            >
              <Play className="w-4 h-4" />
            </button>
          )}
          <button
            className="p-1 text-textSecondary hover:text-textPrimary transition-colors"
            title="Configure Agent"
          >
            <Settings className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDeleteAgent(row.agentId)}
            className="p-1 text-red-400 hover:text-red-300 transition-colors"
            title="Delete Agent"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ]

  const runningAgents = agents.filter(a => a.status === 'running').length
  const totalDocuments = agents.reduce((sum, agent) => sum + agent.performanceMetrics.documentsProcessed, 0)
  const avgAccuracy = agents.length > 0 
    ? agents.reduce((sum, agent) => sum + agent.performanceMetrics.accuracy, 0) / agents.length 
    : 0

  return (
    <div className="space-y-lg animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display text-textPrimary mb-2">AI Agents</h1>
          <p className="text-body text-textSecondary">Manage and monitor your deployed AI agents</p>
        </div>
        <button
          onClick={() => setShowDeployModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Deploy Agent
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-caption text-textSecondary">Total Agents</p>
              <p className="text-heading2 text-textPrimary">{agents.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-500/20">
              <Play className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-caption text-textSecondary">Running Agents</p>
              <p className="text-heading2 text-textPrimary">{runningAgents}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-accent/20">
              <Settings className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-caption text-textSecondary">Avg Accuracy</p>
              <p className="text-heading2 text-textPrimary">{(avgAccuracy * 100).toFixed(1)}%</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Agents Table */}
      <Card>
        <div className="flex items-center justify-between mb-md">
          <h3 className="text-heading2 text-textPrimary">All Agents</h3>
          <div className="text-caption text-textSecondary">
            {totalDocuments.toLocaleString()} documents processed total
          </div>
        </div>
        <DataTable 
          data={agents} 
          columns={columns} 
          withPagination={true}
          sortable={true}
        />
      </Card>

      {showDeployModal && (
        <AgentDeployModal onClose={() => setShowDeployModal(false)} />
      )}
    </div>
  )
}

export default Agents