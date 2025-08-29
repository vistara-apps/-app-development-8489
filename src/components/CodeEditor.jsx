import React from 'react'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'

const CodeEditor = ({ code, language = 'yaml', variant = 'standalone', onChange, readOnly = false }) => {
  if (variant === 'inline') {
    return (
      <div className="bg-gray-800 rounded-md p-3 text-sm">
        <SyntaxHighlighter 
          language={language} 
          style={vscDarkPlus}
          customStyle={{ background: 'transparent', padding: 0, margin: 0 }}
        >
          {code}
        </SyntaxHighlighter>
      </div>
    )
  }

  return (
    <div className="border border-gray-700 rounded-lg overflow-hidden">
      <div className="bg-gray-700/50 px-4 py-2 border-b border-gray-700">
        <span className="text-caption text-textSecondary uppercase">{language}</span>
      </div>
      <div className="relative">
        {readOnly ? (
          <SyntaxHighlighter 
            language={language} 
            style={vscDarkPlus}
            customStyle={{ margin: 0, background: 'hsl(220 20% 20%)' }}
          >
            {code}
          </SyntaxHighlighter>
        ) : (
          <textarea
            value={code}
            onChange={(e) => onChange?.(e.target.value)}
            className="w-full h-64 p-4 bg-surface text-textPrimary font-mono text-sm resize-none focus:outline-none"
            spellCheck={false}
          />
        )}
      </div>
    </div>
  )
}

export default CodeEditor