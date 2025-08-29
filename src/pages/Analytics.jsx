import React from 'react'
import { useData } from '../contexts/DataContext'
import Card from '../components/Card'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts'
import { TrendingUp, DollarSign, Clock, Target } from 'lucide-react'

const Analytics = () => {
  const { agents, loading } = useData()

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-textSecondary">Loading analytics...</div>
      </div>
    )
  }

  // Calculate metrics
  const totalDocuments = agents.reduce((sum, agent) => sum + agent.performanceMetrics.documentsProcessed, 0)
  const totalCost = agents.reduce((sum, agent) => sum + (agent.performanceMetrics.documentsProcessed * agent.performanceMetrics.costPerDocument), 0)
  const avgProcessingTime = agents.length > 0 
    ? agents.reduce((sum, agent) => sum + agent.performanceMetrics.averageProcessingTime, 0) / agents.length 
    : 0
  const avgAccuracy = agents.length > 0 
    ? agents.reduce((sum, agent) => sum + agent.performanceMetrics.accuracy, 0) / agents.length 
    : 0

  // Mock time series data
  const timeSeriesData = [
    { time: '00:00', documents: 120, cost: 14.4, accuracy: 92 },
    { time: '04:00', documents: 180, cost: 21.6, accuracy: 94 },
    { time: '08:00', documents: 320, cost: 38.4, accuracy: 91 },
    { time: '12:00', documents: 420, cost: 50.4, accuracy: 93 },
    { time: '16:00', documents: 380, cost: 45.6, accuracy: 95 },
    { time: '20:00', documents: 290, cost: 34.8, accuracy: 89 },
  ]

  // Agent performance data
  const agentPerformanceData = agents.map(agent => ({
    name: agent.name.split(' ')[0],
    documents: agent.performanceMetrics.documentsProcessed,
    accuracy: agent.performanceMetrics.accuracy * 100,
    cost: agent.performanceMetrics.documentsProcessed * agent.performanceMetrics.costPerDocument
  }))

  // Industry distribution
  const industryData = agents.reduce((acc, agent) => {
    const industry = agent.industryTemplate
    const existing = acc.find(item => item.name === industry)
    if (existing) {
      existing.value += 1
    } else {
      acc.push({ name: industry, value: 1 })
    }
    return acc
  }, [])

  const COLORS = ['hsl(220 100% 50%)', 'hsl(140 50% 50%)', 'hsl(45 100% 60%)', 'hsl(340 80% 60%)']

  const metrics = [
    {
      title: 'Documents Processed',
      value: totalDocuments.toLocaleString(),
      icon: TrendingUp,
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/20',
      change: '+12.5%'
    },
    {
      title: 'Total Cost',
      value: `$${totalCost.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-500/20',
      change: '+8.3%'
    },
    {
      title: 'Avg Processing Time',
      value: `${avgProcessingTime.toFixed(1)}s`,
      icon: Clock,
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/20',
      change: '-5.2%'
    },
    {
      title: 'Avg Accuracy',
      value: `${(avgAccuracy * 100).toFixed(1)}%`,
      icon: Target,
      color: 'text-green-400',
      bgColor: 'bg-green-500/20',
      change: '+2.1%'
    }
  ]

  return (
    <div className="space-y-lg animate-fade-in">
      <div>
        <h1 className="text-display text-textPrimary mb-2">Analytics</h1>
        <p className="text-body text-textSecondary">
          Monitor performance metrics and insights across your AI agent fleet
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-md">
        {metrics.map((metric, index) => (
          <Card key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                  <metric.icon className={`w-5 h-5 ${metric.color}`} />
                </div>
                <div>
                  <p className="text-caption text-textSecondary">{metric.title}</p>
                  <p className="text-heading2 text-textPrimary">{metric.value}</p>
                </div>
              </div>
              <div className={`text-caption ${
                metric.change.startsWith('+') ? 'text-green-400' : 'text-red-400'
              }`}>
                {metric.change}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Performance Over Time */}
        <Card>
          <h3 className="text-heading2 text-textPrimary mb-md">Performance Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(220 20% 20%)', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="documents" 
                stroke="hsl(220 100% 50%)" 
                strokeWidth={2}
                dot={{ fill: 'hsl(220 100% 50%)', strokeWidth: 2 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Agent Performance Comparison */}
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

        {/* Cost Analysis */}
        <Card>
          <h3 className="text-heading2 text-textPrimary mb-md">Cost Analysis</h3>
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
                formatter={(value) => [`$${value.toFixed(2)}`, 'Cost']}
              />
              <Bar dataKey="cost" fill="hsl(45 100% 60%)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Industry Distribution */}
        <Card>
          <h3 className="text-heading2 text-textPrimary mb-md">Industry Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={industryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {industryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(220 20% 20%)', 
                  border: '1px solid #374151',
                  borderRadius: '8px'
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Detailed Performance Table */}
      <Card>
        <h3 className="text-heading2 text-textPrimary mb-md">Detailed Performance Metrics</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-700/50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-textSecondary uppercase">Agent</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-textSecondary uppercase">Industry</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-textSecondary uppercase">Documents</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-textSecondary uppercase">Accuracy</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-textSecondary uppercase">Avg Time</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-textSecondary uppercase">Total Cost</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-textSecondary uppercase">Cost/Doc</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {agents.map((agent) => (
                <tr key={agent.agentId} className="hover:bg-gray-700/30">
                  <td className="px-4 py-3 text-body text-textPrimary">{agent.name}</td>
                  <td className="px-4 py-3 text-body text-textSecondary capitalize">{agent.industryTemplate}</td>
                  <td className="px-4 py-3 text-body text-textPrimary">
                    {agent.performanceMetrics.documentsProcessed.toLocaleString()}
                  </td>
                  <td className="px-4 py-3 text-body text-textPrimary">
                    {(agent.performanceMetrics.accuracy * 100).toFixed(1)}%
                  </td>
                  <td className="px-4 py-3 text-body text-textPrimary">
                    {agent.performanceMetrics.averageProcessingTime.toFixed(1)}s
                  </td>
                  <td className="px-4 py-3 text-body text-textPrimary">
                    ${(agent.performanceMetrics.documentsProcessed * agent.performanceMetrics.costPerDocument).toFixed(2)}
                  </td>
                  <td className="px-4 py-3 text-body text-textPrimary">
                    ${agent.performanceMetrics.costPerDocument.toFixed(3)}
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

export default Analytics