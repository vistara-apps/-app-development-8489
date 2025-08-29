import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import Card from '../components/Card'
import DataTable from '../components/DataTable'
import { Workflow, Play, Pause, Settings, Plus, Users } from 'lucide-react'

const Workflows = () => {
  const { workflows, agents, loading } = useData()
  const [selectedWorkflow, setSelectedWorkflow] = useState(null)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-textSecondary">Loading workflows...</div>
      </div>
    )
  }

  const activeWorkflows = workflows.filter(w => w.status === 'active').length
  const totalAgentsInWorkflows = workflows.reduce((sum, workflow) => sum + workflow.agents.length, 0)

  const columns = [
    {
      key: 'name',
      label: 'Name',
      render: (value, row) => (
        <div className="flex items-center gap-2">
          <Workflow className="w-4 h-4 text-primary" />
          <span className="font-medium">{value}</span>
        </div>
      )
    },
    {
      key: 'industry',
      label: 'Industry',
      render: (value) => <span className="capitalize">{value}</span>
    },
    {
      key: 'status',
      label: 'Status',
      render: (value) => (
        <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${
          value === 'active' 
            ? 'bg-green-500/20 text-green-400' 
            : 'bg-gray-500/20 text-gray-400'
        }`}>
          <div className="w-2 h-2 rounded-full bg-current mr-1" />
          {value}
        </span>
      )
    },
    {
      key: 'agents',
      label: 'Agents',
      render: (value) => (
        <div className="flex items-center gap-1">
          <Users className="w-4 h-4 text-textSecondary" />
          <span>{value.length}</span>
        </div>
      )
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
          <button
            onClick={() => setSelectedWorkflow(row)}
            className="p-1 text-textSecondary hover:text-textPrimary transition-colors"
            title="View Workflow"
          >
            <Settings className="w-4 h-4" />
          </button>
          {row.status === 'active' ? (
            <button
              className="p-1 text-yellow-400 hover:text-yellow-300 transition-colors"
              title="Pause Workflow"
            >
              <Pause className="w-4 h-4" />
            </button>
          ) : (
            <button
              className="p-1 text-green-400 hover:text-green-300 transition-colors"
              title="Start Workflow"
            >
              <Play className="w-4 h-4" />
            </button>
          )}
        </div>
      )
    }
  ]

  const getWorkflowAgents = (workflowAgentIds) => {
    return agents.filter(agent => workflowAgentIds.includes(agent.agentId))
  }

  return (
    <div className="space-y-lg animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display text-textPrimary mb-2">Workflows</h1>
          <p className="text-body text-textSecondary">
            Orchestrate multiple AI agents to work together on complex tasks
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          Create Workflow
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/20">
              <Workflow className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-caption text-textSecondary">Total Workflows</p>
              <p className="text-heading2 text-textPrimary">{workflows.length}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-green-500/20">
              <Play className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-caption text-textSecondary">Active Workflows</p>
              <p className="text-heading2 text-textPrimary">{activeWorkflows}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-accent/20">
              <Users className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-caption text-textSecondary">Agents in Workflows</p>
              <p className="text-heading2 text-textPrimary">{totalAgentsInWorkflows}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Workflows Table */}
        <div className="space-y-md">
          <Card>
            <h3 className="text-heading2 text-textPrimary mb-md">All Workflows</h3>
            <DataTable 
              data={workflows} 
              columns={columns} 
              sortable={true}
            />
          </Card>
        </div>

        {/* Workflow Details */}
        <div className="space-y-md">
          <h2 className="text-heading1 text-textPrimary">Workflow Details</h2>
          {selectedWorkflow ? (
            <Card>
              <div className="space-y-md">
                <div>
                  <h3 className="text-heading2 text-textPrimary mb-2">{selectedWorkflow.name}</h3>
                  <p className="text-body text-textSecondary mb-md">{selectedWorkflow.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-gray-700 text-textSecondary text-xs rounded capitalize">
                      {selectedWorkflow.industry}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      selectedWorkflow.status === 'active'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-gray-500/20 text-gray-400'
                    }`}>
                      {selectedWorkflow.status}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="text-heading2 text-textPrimary mb-2">Assigned Agents</h4>
                  <div className="space-y-2">
                    {getWorkflowAgents(selectedWorkflow.agents).map((agent) => (
                      <div
                        key={agent.agentId}
                        className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg"
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${
                            agent.status === 'running' ? 'bg-green-400' :
                            agent.status === 'error' ? 'bg-red-400' : 'bg-gray-400'
                          }`} />
                          <span className="text-body text-textPrimary">{agent.name}</span>
                        </div>
                        <span className="text-caption text-textSecondary capitalize">
                          {agent.type}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
                    Configure
                  </button>
                  <button className="px-4 py-2 border border-gray-700 text-textPrimary rounded-lg hover:bg-gray-700/50 transition-colors">
                    Clone
                  </button>
                </div>
              </div>
            </Card>
          ) : (
            <Card>
              <div className="text-center py-xl">
                <Workflow className="w-12 h-12 text-textSecondary mx-auto mb-3" />
                <p className="text-body text-textSecondary">
                  Select a workflow to view its details
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default Workflows