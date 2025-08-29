import React from 'react'
import { useData } from '../contexts/DataContext'
import Card from '../components/Card'
import AgentStatusBadge from '../components/AgentStatusBadge'
import { Bot, Workflow, TrendingUp, DollarSign, Activity, AlertTriangle } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'

const Dashboard = () => {
  const { agents, workflows, loading } = useData()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-textSecondary">Loading dashboard...</div>
      </div>
    )
  }

  const totalAgents = agents.length
  const runningAgents = agents.filter(a => a.status === 'running').length
  const errorAgents = agents.filter(a => a.status === 'error').length
  const activeWorkflows = workflows.filter(w => w.status === 'active').length

  const totalDocumentsProcessed = agents.reduce((sum, agent) => sum + agent.performanceMetrics.documentsProcessed, 0)
  const totalCost = agents.reduce((sum, agent) => sum + (agent.performanceMetrics.documentsProcessed * agent.performanceMetrics.costPerDocument), 0)

  // Mock performance data
  const performanceData = [
    { name: 'Mon', documents: 1200, cost: 145 },
    { name: 'Tue', documents: 1900, cost: 228 },
    { name: 'Wed', documents: 1500, cost: 180 },
    { name: 'Thu', documents: 2100, cost: 252 },
    { name: 'Fri', documents: 1800, cost: 216 },
    { name: 'Sat', documents: 1400, cost: 168 },
    { name: 'Sun', documents: 1600, cost: 192 },
  ]

  const agentPerformanceData = agents.map(agent => ({
    name: agent.name.slice(0, 15) + '...',
    documents: agent.performanceMetrics.documentsProcessed,
    accuracy: agent.performanceMetrics.accuracy * 100
  }))

  const stats = [
    {
      title: 'Total Agents',
      value: totalAgents,
      icon: Bot,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20'
    },
    {
      title: 'Running Agents',
      value: runningAgents,
      icon: Activity,
      color: 'text-green-400',
      bgColor: 'bg-green-500/20'
    },
    {
      title: 'Active Workflows',
      value: activeWorkflows,
      icon: Workflow,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/20'
    },
    {
      title: 'Documents Processed',
      value: totalDocumentsProcessed.toLocaleString(),
      icon: TrendingUp,
      color: 'text-accent',
      bgColor: 'bg-accent/20'
    },
    {
      title: 'Total Cost',
      value: `$${totalCost.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/20'
    },
    {
      title: 'Error Agents',
      value: errorAgents,
      icon: AlertTriangle,
      color: 'text-red-400',
      bgColor: 'bg-red-500/20'
    }
  ]

  return (
    <div className="space-y-lg animate-fade-in">
      <div>
        <h1 className="text-display text-textPrimary mb-2">Dashboard</h1>
        <p className="text-body text-textSecondary">Monitor your AI agent fleet performance and metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-md">
        {stats.map((stat, index) => (
          <Card key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <p className="text-caption text-textSecondary">{stat.title}</p>
                <p className="text-heading2 text-textPrimary">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        <Card>
          <h3 className="text-heading2 text-textPrimary mb-md">Performance Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(220 20% 20%)', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="documents" 
                stroke="hsl(220 100% 50%)" 
                fill="hsl(220 100% 50%)" 
                fillOpacity={0.2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-heading2 text-textPrimary mb-md">Agent Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={agentPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(220 20% 20%)', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Bar dataKey="documents" fill="hsl(140 50% 50%)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Agents */}
      <Card>
        <h3 className="text-heading2 text-textPrimary mb-md">Recent Agents</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-textSecondary uppercase">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-textSecondary uppercase">Industry</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-textSecondary uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-textSecondary uppercase">Documents</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-textSecondary uppercase">Accuracy</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-textSecondary uppercase">Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {agents.slice(0, 5).map((agent) => (
                <tr key={agent.agentId} className="hover:bg-gray-700/30">
                  <td className="px-4 py-3 text-body text-textPrimary">{agent.name}</td>
                  <td className="px-4 py-3 text-body text-textSecondary capitalize">{agent.industryTemplate}</td>
                  <td className="px-4 py-3">
                    <AgentStatusBadge status={agent.status} />
                  </td>
                  <td className="px-4 py-3 text-body text-textPrimary">
                    {agent.performanceMetrics.documentsProcessed.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-body text-textPrimary">
                    {(agent.performanceMetrics.accuracy * 100).toFixed(1)}%
                  </td>
                  <td className="px-4 py-3 text-body text-textPrimary">
                    ${(agent.performanceMetrics.documentsProcessed * agent.performanceMetrics.costPerDocument).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}

export default Dashboard