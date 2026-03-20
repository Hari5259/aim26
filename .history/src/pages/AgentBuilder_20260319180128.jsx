import { useState } from 'react'
import {
  Bot, Plus, Settings, Trash2, Play, Pause,
  MessageSquare, Code, FileText, Shield, Zap,
  ChevronRight, Users, Brain, Check
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const AGENT_TEMPLATES = [
  {
    id: 'it-support',
    name: 'IT Support Agent',
    description: 'Handles password resets, VPN issues, software problems',
    icon: Code,
    color: 'blue',
    skills: ['Password Reset', 'VPN Help', 'Software Install', 'Troubleshooting'],
  },
  {
    id: 'hr-assistant',
    name: 'HR Assistant',
    description: 'Answers policy questions, PTO, benefits, onboarding',
    icon: Users,
    color: 'purple',
    skills: ['PTO Requests', 'Benefits Info', 'Policy Questions', 'Onboarding'],
  },
  {
    id: 'doc-helper',
    name: 'Document Helper',
    description: 'Finds documents, summarizes content, answers questions',
    icon: FileText,
    color: 'green',
    skills: ['Document Search', 'Summarization', 'Data Extraction', 'Q&A'],
  },
  {
    id: 'security',
    name: 'Security Advisor',
    description: 'Security best practices, compliance, incident response',
    icon: Shield,
    color: 'red',
    skills: ['Security Policy', 'Incident Help', 'Compliance', 'Training'],
  },
]

const EXISTING_AGENTS = [
  {
    id: 1,
    name: 'General Assistant',
    status: 'active',
    queries: 423,
    template: 'Custom',
    created: '2024-01-15',
  },
  {
    id: 2,
    name: 'IT Helpdesk Bot',
    status: 'active',
    queries: 892,
    template: 'IT Support',
    created: '2024-02-03',
  },
]

export default function AgentBuilder() {
  const [agents, setAgents] = useState(EXISTING_AGENTS)
  const [selectedTemplate, setSelectedTemplate] = useState(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [newAgentName, setNewAgentName] = useState('')

  const createAgent = () => {
    if (!newAgentName.trim() || !selectedTemplate) return

    const newAgent = {
      id: Date.now(),
      name: newAgentName,
      status: 'active',
      queries: 0,
      template: selectedTemplate.name,
      created: new Date().toISOString().split('T')[0],
    }

    setAgents(prev => [...prev, newAgent])
    setShowCreateModal(false)
    setNewAgentName('')
    setSelectedTemplate(null)
  }

  const toggleAgent = (id) => {
    setAgents(prev => prev.map(a =>
      a.id === id ? { ...a, status: a.status === 'active' ? 'paused' : 'active' } : a
    ))
  }

  const deleteAgent = (id) => {
    setAgents(prev => prev.filter(a => a.id !== id))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Agent Builder</h1>
          <p className="text-gray-400">Create and manage specialized AI agents for your team</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
        >
          <Plus size={18} />
          Create Agent
        </button>
      </div>

      {/* Agent Templates */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Agent Templates</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {AGENT_TEMPLATES.map((template) => (
            <motion.button
              key={template.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => {
                setSelectedTemplate(template)
                setShowCreateModal(true)
              }}
              className={`p-5 rounded-xl border border-gray-700 bg-gray-800/50 hover:border-${template.color}-500/50 text-left transition-colors`}
            >
              <div className={`w-10 h-10 rounded-lg bg-${template.color}-500/20 flex items-center justify-center mb-3`}>
                <template.icon size={20} className={`text-${template.color}-400`} />
              </div>
              <h3 className="font-medium mb-1">{template.name}</h3>
              <p className="text-sm text-gray-400 mb-3">{template.description}</p>
              <div className="flex flex-wrap gap-1">
                {template.skills.slice(0, 2).map((skill) => (
                  <span key={skill} className="text-xs px-2 py-0.5 bg-gray-700 rounded-full">
                    {skill}
                  </span>
                ))}
                {template.skills.length > 2 && (
                  <span className="text-xs px-2 py-0.5 bg-gray-700 rounded-full">
                    +{template.skills.length - 2}
                  </span>
                )}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Existing Agents */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Your Agents</h2>
        <div className="space-y-3">
          {agents.map((agent) => (
            <motion.div
              key={agent.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4 p-4 bg-gray-800/50 border border-gray-700 rounded-xl"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Bot size={24} />
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium">{agent.name}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    agent.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {agent.status}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-400 mt-1">
                  <span className="flex items-center gap-1">
                    <MessageSquare size={14} />
                    {agent.queries} queries
                  </span>
                  <span>{agent.template}</span>
                  <span>Created {agent.created}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleAgent(agent.id)}
                  className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                  title={agent.status === 'active' ? 'Pause' : 'Activate'}
                >
                  {agent.status === 'active' ? <Pause size={18} /> : <Play size={18} />}
                </button>
                <button
                  className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                  title="Settings"
                >
                  <Settings size={18} />
                </button>
                <button
                  onClick={() => deleteAgent(agent.id)}
                  className="p-2 hover:bg-red-500/20 text-gray-400 hover:text-red-400 rounded-lg transition-colors"
                  title="Delete"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </motion.div>
          ))}

          {agents.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Bot size={48} className="mx-auto mb-4 opacity-50" />
              <p>No agents yet. Create your first agent to get started!</p>
            </div>
          )}
        </div>
      </div>

      {/* Create Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-800 border border-gray-700 rounded-2xl p-6 w-full max-w-lg"
            >
              <h2 className="text-xl font-semibold mb-4">Create New Agent</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Agent Name</label>
                  <input
                    type="text"
                    value={newAgentName}
                    onChange={(e) => setNewAgentName(e.target.value)}
                    placeholder="e.g., My IT Support Bot"
                    className="w-full px-4 py-2.5 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-2">Template</label>
                  <div className="grid grid-cols-2 gap-2">
                    {AGENT_TEMPLATES.map((t) => (
                      <button
                        key={t.id}
                        onClick={() => setSelectedTemplate(t)}
                        className={`p-3 rounded-lg border text-left transition-colors ${
                          selectedTemplate?.id === t.id
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-gray-700 hover:border-gray-600'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <t.icon size={16} />
                          <span className="text-sm font-medium">{t.name}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {selectedTemplate && (
                  <div className="p-3 bg-gray-900 rounded-lg">
                    <p className="text-sm text-gray-400 mb-2">Skills included:</p>
                    <div className="flex flex-wrap gap-1">
                      {selectedTemplate.skills.map((skill) => (
                        <span key={skill} className="text-xs px-2 py-1 bg-gray-700 rounded-full flex items-center gap-1">
                          <Check size={12} className="text-green-400" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-2.5 border border-gray-700 rounded-lg hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={createAgent}
                  disabled={!newAgentName.trim() || !selectedTemplate}
                  className="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
                >
                  Create Agent
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
