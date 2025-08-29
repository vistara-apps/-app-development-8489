import React, { useState } from 'react'
import { useData } from '../contexts/DataContext'
import Card from '../components/Card'
import CodeEditor from '../components/CodeEditor'
import { FileText, Eye, Play, Download } from 'lucide-react'
import yaml from 'js-yaml'

const Templates = () => {
  const { templates, loading } = useData()
  const [selectedTemplate, setSelectedTemplate] = useState(null)

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-textSecondary">Loading templates...</div>
      </div>
    )
  }

  const industries = [...new Set(templates.map(t => t.industry))]

  const handleViewTemplate = (template) => {
    setSelectedTemplate(template)
  }

  const handleDeployFromTemplate = (template) => {
    // This would trigger the deploy modal with the template pre-selected
    console.log('Deploy template:', template.name)
  }

  return (
    <div className="space-y-lg animate-fade-in">
      <div>
        <h1 className="text-display text-textPrimary mb-2">Agent Templates</h1>
        <p className="text-body text-textSecondary">
          Pre-built AI agent configurations optimized for specific industries and use cases
        </p>
      </div>

      {/* Industry Filter */}
      <div className="flex flex-wrap gap-2">
        {industries.map((industry) => (
          <button
            key={industry}
            className="px-3 py-1 bg-gray-700 text-textSecondary rounded-lg hover:bg-gray-600 hover:text-textPrimary transition-colors capitalize"
          >
            {industry}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Templates List */}
        <div className="space-y-md">
          <h2 className="text-heading1 text-textPrimary">Available Templates</h2>
          <div className="grid gap-md">
            {templates.map((template) => (
              <Card key={template.templateId} className="hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-primary/20 flex-shrink-0">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-heading2 text-textPrimary mb-1">{template.name}</h3>
                    <p className="text-body text-textSecondary mb-3 leading-relaxed">
                      {template.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="inline-block px-2 py-1 bg-gray-700 text-textSecondary text-xs rounded capitalize">
                        {template.industry}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewTemplate(template)}
                          className="flex items-center gap-1 px-2 py-1 text-textSecondary hover:text-textPrimary transition-colors"
                          title="View Configuration"
                        >
                          <Eye className="w-4 h-4" />
                          <span className="text-caption">View</span>
                        </button>
                        <button
                          onClick={() => handleDeployFromTemplate(template)}
                          className="flex items-center gap-1 px-2 py-1 text-primary hover:text-primary/80 transition-colors"
                          title="Deploy Agent"
                        >
                          <Play className="w-4 h-4" />
                          <span className="text-caption">Deploy</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Template Details */}
        <div className="space-y-md">
          <h2 className="text-heading1 text-textPrimary">Template Configuration</h2>
          {selectedTemplate ? (
            <Card>
              <div className="space-y-md">
                <div>
                  <h3 className="text-heading2 text-textPrimary mb-2">{selectedTemplate.name}</h3>
                  <p className="text-body text-textSecondary mb-md">{selectedTemplate.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-1 bg-gray-700 text-textSecondary text-xs rounded capitalize">
                      {selectedTemplate.industry}
                    </span>
                    <span className="text-caption text-textSecondary">
                      Created {new Date(selectedTemplate.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-body text-textPrimary">Configuration Schema</label>
                    <button className="flex items-center gap-1 px-2 py-1 text-textSecondary hover:text-textPrimary transition-colors">
                      <Download className="w-4 h-4" />
                      <span className="text-caption">Export</span>
                    </button>
                  </div>
                  <CodeEditor
                    code={yaml.dump(selectedTemplate.configurationSchema, { indent: 2 })}
                    language="yaml"
                    readOnly={true}
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => handleDeployFromTemplate(selectedTemplate)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    <Play className="w-4 h-4" />
                    Deploy Agent
                  </button>
                  <button className="px-4 py-2 border border-gray-700 text-textPrimary rounded-lg hover:bg-gray-700/50 transition-colors">
                    Customize
                  </button>
                </div>
              </div>
            </Card>
          ) : (
            <Card>
              <div className="text-center py-xl">
                <FileText className="w-12 h-12 text-textSecondary mx-auto mb-3" />
                <p className="text-body text-textSecondary">
                  Select a template to view its configuration
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

export default Templates