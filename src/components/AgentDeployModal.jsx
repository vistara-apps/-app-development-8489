import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import { X } from 'lucide-react'
import CodeEditor from './CodeEditor'
import yaml from 'js-yaml'

const AgentDeployModal = ({ onClose }) => {
  const { templates, deployAgent } = useData()
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [agentName, setAgentName] = useState('')
  const [configuration, setConfiguration] = useState('')
  const [deploying, setDeploying] = useState(false)

  const handleTemplateSelect = (templateId) => {
    const template = templates.find(t => t.templateId === templateId)
    if (template) {
      setSelectedTemplate(templateId)
      setAgentName(template.name)
      setConfiguration(yaml.dump(template.configurationSchema, { indent: 2 }))
    }
  }

  const handleDeploy = async () => {
    if (!selectedTemplate || !agentName) return

    setDeploying(true)
    try {
      let config = {}
      try {
        config = yaml.load(configuration) || {}
      } catch (e) {
        alert('Invalid YAML configuration')
        return
      }

      await deployAgent(selectedTemplate, { name: agentName, ...config })
      onClose()
    } catch (error) {
      alert('Failed to deploy agent: ' + error.message)
    } finally {
      setDeploying(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-modal w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-lg border-b border-gray-700">
          <h2 className="text-heading1 text-textPrimary">Deploy New Agent</h2>
          <button
            onClick={onClose}
            className="p-1 text-textSecondary hover:text-textPrimary transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-lg space-y-lg overflow-y-auto max-h-[calc(90vh-120px)]">
          {/* Template Selection */}
          <div>
            <label className="block text-body text-textPrimary mb-2">Select Template</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              {templates.map((template) => (
                <div
                  key={template.templateId}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedTemplate === template.templateId
                      ? 'border-primary bg-primary/10'
                      : 'border-gray-700 hover:border-gray-600'
                  }`}
                  onClick={() => handleTemplateSelect(template.templateId)}
                >
                  <h3 className="text-heading2 text-textPrimary mb-1">{template.name}</h3>
                  <p className="text-caption text-textSecondary mb-2">{template.description}</p>
                  <span className="inline-block px-2 py-1 bg-gray-700 text-textSecondary text-xs rounded capitalize">
                    {template.industry}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {selectedTemplate && (
            <>
              {/* Agent Name */}
              <div>
                <label className="block text-body text-textPrimary mb-2">Agent Name</label>
                <input
                  type="text"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                  className="w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-textPrimary focus:outline-none focus:border-primary"
                  placeholder="Enter agent name"
                />
              </div>

              {/* Configuration */}
              <div>
                <label className="block text-body text-textPrimary mb-2">Configuration (YAML)</label>
                <CodeEditor
                  code={configuration}
                  language="yaml"
                  onChange={setConfiguration}
                />
              </div>
            </>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 p-lg border-t border-gray-700">
          <button
            onClick={onClose}
            className="px-4 py-2 text-textSecondary hover:text-textPrimary transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDeploy}
            disabled={!selectedTemplate || !agentName || deploying}
            className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            {deploying ? 'Deploying...' : 'Deploy Agent'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default AgentDeployModal