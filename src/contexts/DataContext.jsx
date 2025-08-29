import React, { createContext, useContext, useState, useEffect } from 'react'

const DataContext = createContext()

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export const DataProvider = ({ children }) => {
  const [agents, setAgents] = useState([])
  const [workflows, setWorkflows] = useState([])
  const [templates, setTemplates] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initialize with demo data
    setTimeout(() => {
      setAgents([
        {
          agentId: '1',
          name: 'Legal Document Analyzer',
          type: 'document-analysis',
          industryTemplate: 'legal',
          status: 'running',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          updatedAt: new Date().toISOString(),
          configuration: {
            model: 'gpt-4',
            temperature: 0.1,
            maxTokens: 2048
          },
          performanceMetrics: {
            documentsProcessed: 1247,
            averageProcessingTime: 2.3,
            accuracy: 0.94,
            costPerDocument: 0.12
          }
        },
        {
          agentId: '2',
          name: 'Financial Risk Assessor',
          type: 'risk-analysis',
          industryTemplate: 'finance',
          status: 'running',
          createdAt: new Date(Date.now() - 172800000).toISOString(),
          updatedAt: new Date().toISOString(),
          configuration: {
            model: 'gpt-4',
            temperature: 0.2,
            maxTokens: 1024
          },
          performanceMetrics: {
            documentsProcessed: 892,
            averageProcessingTime: 1.8,
            accuracy: 0.91,
            costPerDocument: 0.08
          }
        },
        {
          agentId: '3',
          name: 'Medical Data Processor',
          type: 'data-processing',
          industryTemplate: 'healthcare',
          status: 'error',
          createdAt: new Date(Date.now() - 259200000).toISOString(),
          updatedAt: new Date().toISOString(),
          configuration: {
            model: 'gpt-3.5-turbo',
            temperature: 0.0,
            maxTokens: 1536
          },
          performanceMetrics: {
            documentsProcessed: 456,
            averageProcessingTime: 3.1,
            accuracy: 0.87,
            costPerDocument: 0.06
          }
        }
      ])

      setWorkflows([
        {
          workflowId: '1',
          name: 'Contract Review Pipeline',
          description: 'Automated legal contract analysis and risk assessment',
          industry: 'legal',
          status: 'active',
          createdAt: new Date(Date.now() - 86400000).toISOString(),
          updatedAt: new Date().toISOString(),
          agents: ['1']
        },
        {
          workflowId: '2',
          name: 'Portfolio Analysis',
          description: 'Real-time financial portfolio risk evaluation',
          industry: 'finance',
          status: 'active',
          createdAt: new Date(Date.now() - 172800000).toISOString(),
          updatedAt: new Date().toISOString(),
          agents: ['2']
        }
      ])

      setTemplates([
        {
          templateId: '1',
          name: 'Legal Document Analysis',
          description: 'Analyze legal documents for compliance, risk factors, and key clauses',
          industry: 'legal',
          configurationSchema: {
            model: 'gpt-4',
            temperature: 0.1,
            maxTokens: 2048,
            systemPrompt: 'You are a legal document analyzer...'
          },
          createdAt: new Date().toISOString()
        },
        {
          templateId: '2',
          name: 'Financial Risk Assessment',
          description: 'Evaluate financial data for risk factors and investment opportunities',
          industry: 'finance',
          configurationSchema: {
            model: 'gpt-4',
            temperature: 0.2,
            maxTokens: 1024,
            systemPrompt: 'You are a financial risk analyst...'
          },
          createdAt: new Date().toISOString()
        },
        {
          templateId: '3',
          name: 'Medical Data Processing',
          description: 'Process and analyze medical records for insights and anomalies',
          industry: 'healthcare',
          configurationSchema: {
            model: 'gpt-3.5-turbo',
            temperature: 0.0,
            maxTokens: 1536,
            systemPrompt: 'You are a medical data processor...'
          },
          createdAt: new Date().toISOString()
        },
        {
          templateId: '4',
          name: 'Code Review Assistant',
          description: 'Automated code review for security, performance, and best practices',
          industry: 'technology',
          configurationSchema: {
            model: 'gpt-4',
            temperature: 0.1,
            maxTokens: 2048,
            systemPrompt: 'You are a senior software engineer...'
          },
          createdAt: new Date().toISOString()
        }
      ])

      setLoading(false)
    }, 1000)
  }, [])

  const deployAgent = async (templateId, config) => {
    const template = templates.find(t => t.templateId === templateId)
    if (!template) throw new Error('Template not found')

    const newAgent = {
      agentId: Date.now().toString(),
      name: config.name || template.name,
      type: template.industry,
      industryTemplate: template.industry,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      configuration: { ...template.configurationSchema, ...config },
      performanceMetrics: {
        documentsProcessed: 0,
        averageProcessingTime: 0,
        accuracy: 0,
        costPerDocument: 0
      }
    }

    setAgents(prev => [...prev, newAgent])

    // Simulate deployment
    setTimeout(() => {
      setAgents(prev => prev.map(agent => 
        agent.agentId === newAgent.agentId 
          ? { ...agent, status: 'running' }
          : agent
      ))
    }, 2000)

    return newAgent
  }

  const updateAgent = (agentId, updates) => {
    setAgents(prev => prev.map(agent => 
      agent.agentId === agentId 
        ? { ...agent, ...updates, updatedAt: new Date().toISOString() }
        : agent
    ))
  }

  const deleteAgent = (agentId) => {
    setAgents(prev => prev.filter(agent => agent.agentId !== agentId))
  }

  const value = {
    agents,
    workflows,
    templates,
    loading,
    deployAgent,
    updateAgent,
    deleteAgent
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}