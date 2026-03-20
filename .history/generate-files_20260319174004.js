const fs = require('fs')
const path = require('path')

const files = {
  // Styles
  'src/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background-color: #0f0f12;
  color: #e5e5e5;
  min-height: 100vh;
}

::-webkit-scrollbar { width: 8px; height: 8px; }
::-webkit-scrollbar-track { background: #1a1a1f; }
::-webkit-scrollbar-thumb { background: #32323b; border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: #434351; }

.gradient-text { background: linear-gradient(135deg, #0ea5e9 0%, #a855f7 50%, #0ea5e9 100%); background-size: 200% 200%; -webkit-background-clip: text; background-clip: text; color: transparent; animation: gradient 8s linear infinite; }
.glass-card { background: rgba(26, 26, 31, 0.8); backdrop-filter: blur(16px); border: 1px solid rgba(50, 50, 59, 0.5); }
.gradient-bg { background: linear-gradient(135deg, #0ea5e9 0%, #a855f7 100%); }
.fade-in { animation: fadeIn 0.5s ease both; }
@keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
`,

  // Entry
  'src/main.jsx': `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`,

  'src/App.jsx': `import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import LandingPage from './pages/LandingPage'
import AgentBuilder from './pages/AgentBuilder'
import Dashboard from './pages/Dashboard'
import KnowledgeBase from './pages/KnowledgeBase'
import AgentChat from './pages/AgentChat'
import History from './pages/History'

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route element={<MainLayout />}>
          <Route path="/builder" element={<AgentBuilder />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/knowledge" element={<KnowledgeBase />} />
          <Route path="/chat" element={<AgentChat />} />
          <Route path="/chat/:agentId" element={<AgentChat />} />
          <Route path="/history" element={<History />} />
        </Route>
      </Routes>
    </Router>
  )
}
`,

  // Layouts
  'src/layouts/MainLayout.jsx': `import { Outlet } from 'react-router-dom'
import Sidebar from '../components/common/Sidebar'
import Topbar from '../components/common/Topbar'

export default function MainLayout() {
  return (
    <div className="flex h-screen bg-dark-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
`,

  // Common components
  'src/components/common/Topbar.jsx': `import { Bell, Search, Sparkles } from 'lucide-react'

export default function Topbar() {
  return (
    <header className="h-16 border-b border-dark-800 bg-dark-900/80 backdrop-blur flex items-center justify-between px-6">
      <div className="flex items-center gap-3">
        <Sparkles className="w-5 h-5 text-primary-400" />
        <span className="text-sm text-dark-300">AgentForge – Custom AI Agents Builder</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center px-3 py-2 bg-dark-800 rounded-lg border border-dark-700">
          <Search className="w-4 h-4 text-dark-400 mr-2" />
          <input className="bg-transparent text-sm text-white placeholder-dark-500 outline-none w-40" placeholder="Search agents..." />
        </div>
        <button className="p-2 rounded-lg hover:bg-dark-800 text-dark-300 hover:text-white transition">
          <Bell className="w-5 h-5" />
        </button>
      </div>
    </header>
  )
}
`,

  'src/components/common/Sidebar.jsx': `import { NavLink } from 'react-router-dom'
import { Home, PlusCircle, LayoutDashboard, Database, MessageSquare, History, Sparkles } from 'lucide-react'

const navItems = [
  { to: '/', icon: Home, label: 'Landing' },
  { to: '/builder', icon: PlusCircle, label: 'Agent Builder' },
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/knowledge', icon: Database, label: 'Knowledge Base' },
  { to: '/chat', icon: MessageSquare, label: 'Chat/Test' },
  { to: '/history', icon: History, label: 'Memory/History' },
]

export default function Sidebar() {
  return (
    <aside className="w-64 bg-dark-900 border-r border-dark-800 flex flex-col">
      <div className="p-6 border-b border-dark-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold gradient-text">AgentForge</h1>
            <p className="text-xs text-dark-400">AI Agents Builder</p>
          </div>
        </div>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              \`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 \${isActive ? 'bg-primary-600/15 text-primary-300 border border-primary-600/30' : 'text-dark-300 hover:bg-dark-800 hover:text-white'}\`
            }
          >
            <Icon className="w-5 h-5" />
            <span className="font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-dark-800">
        <div className="glass-card rounded-lg p-4">
          <p className="text-sm text-dark-300 mb-2">Need help?</p>
          <button className="w-full py-2 px-4 rounded-lg bg-primary-600 hover:bg-primary-500 text-white text-sm font-medium transition-colors">
            Quickstart Guide
          </button>
        </div>
      </div>
    </aside>
  )
}
`,

  'src/components/common/Button.jsx': `export default function Button({ children, variant = 'primary', size = 'md', className = '', ...props }) {
  const variants = {
    primary: 'bg-primary-600 hover:bg-primary-500 text-white',
    secondary: 'bg-dark-700 hover:bg-dark-600 text-white border border-dark-600',
    gradient: 'gradient-bg hover:opacity-90 text-white',
    ghost: 'hover:bg-dark-800 text-dark-300 hover:text-white',
  }
  const sizes = { sm: 'px-3 py-1.5 text-sm', md: 'px-4 py-2', lg: 'px-6 py-3 text-lg' }
  return (
    <button
      className={\`rounded-lg font-medium transition-all duration-200 \${variants[variant]} \${sizes[size]} \${className}\`}
      {...props}
    >
      {children}
    </button>
  )
}
`,

  'src/components/common/Card.jsx': `export default function Card({ children, className = '', ...props }) {
  return (
    <div className={\`glass-card rounded-xl p-6 \${className}\`} {...props}>
      {children}
    </div>
  )
}
`,

  'src/components/common/StatCard.jsx': `export default function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="glass-card rounded-xl p-6 flex items-center gap-4">
      <div className={\`w-12 h-12 rounded-xl bg-dark-800 flex items-center justify-center \${color}\`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-sm text-dark-400">{label}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
      </div>
    </div>
  )
}
`,

  // Workflow
  'src/components/workflow/WorkflowPreview.jsx': `import { MessageSquare, Database, Brain, Cpu, ArrowRight } from 'lucide-react'

const steps = [
  { icon: MessageSquare, label: 'Input', color: 'from-blue-500 to-cyan-500' },
  { icon: Database, label: 'Knowledge', color: 'from-cyan-500 to-teal-500' },
  { icon: Brain, label: 'Memory', color: 'from-teal-500 to-purple-500' },
  { icon: Cpu, label: 'Agent Output', color: 'from-purple-500 to-pink-500' },
]

export default function WorkflowPreview() {
  return (
    <div className="glass-card rounded-2xl p-8">
      <h3 className="text-lg font-semibold text-white mb-6 text-center">Agent Workflow</h3>
      <div className="flex items-center justify-between flex-wrap gap-4">
        {steps.map((step, index) => (
          <div key={step.label} className="flex items-center fade-in" style={{ animationDelay: \`\${index * 80}ms\` }}>
            <div className="flex flex-col items-center">
              <div className={\`w-16 h-16 rounded-2xl bg-gradient-to-br \${step.color} flex items-center justify-center shadow-lg\`}>
                <step.icon className="w-8 h-8 text-white" />
              </div>
              <span className="mt-3 text-sm font-medium text-dark-300">{step.label}</span>
            </div>
            {index < steps.length - 1 && (
              <div className="mx-4 flex items-center">
                <div className="w-12 h-0.5 bg-gradient-to-r from-dark-600 to-dark-500" />
                <ArrowRight className="w-4 h-4 text-dark-500 -ml-1" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
`,

  // Chat
  'src/components/chat/ChatMessage.jsx': `import { User, Bot } from 'lucide-react'

export default function ChatMessage({ message, isUser }) {
  return (
    <div className={\`flex gap-4 \${isUser ? 'flex-row-reverse' : ''}\`}>
      <div className={\`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 \${isUser ? 'bg-primary-600' : 'gradient-bg'}\`}>
        {isUser ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
      </div>
      <div className={\`max-w-[70%] rounded-2xl px-4 py-3 \${isUser ? 'bg-primary-600 text-white rounded-tr-md' : 'glass-card text-dark-100 rounded-tl-md'}\`}>
        <p className="text-sm leading-relaxed">{message}</p>
      </div>
    </div>
  )
}
`,

  'src/components/chat/ChatInput.jsx': `import { useState } from 'react'
import { Send, Paperclip, Mic } from 'lucide-react'

export default function ChatInput({ onSend }) {
  const [message, setMessage] = useState('')
  const submit = (e) => { e.preventDefault(); if (!message.trim()) return; onSend(message); setMessage('') }
  return (
    <form onSubmit={submit} className="glass-card rounded-2xl p-4">
      <div className="flex items-center gap-3">
        <button type="button" className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-white transition-colors">
          <Paperclip className="w-5 h-5" />
        </button>
        <input className="flex-1 bg-transparent text-white placeholder-dark-500 outline-none" placeholder="Type your message..." value={message} onChange={(e) => setMessage(e.target.value)} />
        <button type="button" className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-white transition-colors">
          <Mic className="w-5 h-5" />
        </button>
        <button type="submit" className="p-3 rounded-xl gradient-bg text-white">
          <Send className="w-5 h-5" />
        </button>
      </div>
    </form>
  )
}
`,

  // Knowledge
  'src/components/knowledge/FileUpload.jsx': `import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, X } from 'lucide-react'

export default function FileUpload({ files, setFiles }) {
  const onDrop = useCallback((accepted) => {
    setFiles(prev => [...prev, ...accepted.map(file => ({ file, id: Math.random().toString(36).slice(2, 9), progress: 0 }))])
  }, [setFiles])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'application/pdf': ['.pdf'], 'text/plain': ['.txt'], 'application/msword': ['.doc'], 'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'] }
  })

  const removeFile = (id) => setFiles(prev => prev.filter(f => f.id !== id))

  return (
    <div className="space-y-4">
      <div {...getRootProps()} className={\`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-colors \${isDragActive ? 'border-primary-500 bg-primary-500/10' : 'border-dark-600 hover:border-dark-500'}\`}>
        <input {...getInputProps()} />
        <Upload className="w-12 h-12 mx-auto text-dark-400 mb-4" />
        <p className="text-lg font-medium text-white mb-2">{isDragActive ? 'Drop files here' : 'Drag & drop files here'}</p>
        <p className="text-sm text-dark-400">or click to browse (PDF, DOCX, TXT)</p>
      </div>
      {files.length > 0 && (
        <div className="space-y-2">
          {files.map(({ file, id }) => (
            <div key={id} className="glass-card rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-primary-400" />
                <div>
                  <p className="text-sm font-medium text-white">{file.name}</p>
                  <p className="text-xs text-dark-400">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <button onClick={() => removeFile(id)} className="p-1 rounded hover:bg-dark-700 text-dark-400 hover:text-red-400 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
`,

  // Services (mock)
  'src/services/api.js': `import axios from 'axios'

const api = axios.create({ baseURL: '/api', headers: { 'Content-Type': 'application/json' } })

const mockAgents = [
  { id: '1', name: 'Customer Support Agent', description: 'Handles customer inquiries and support tickets automatically', status: 'active', createdAt: '2024-03-15', conversations: 156, accuracy: 94 },
  { id: '2', name: 'Data Analyst', description: 'Analyzes spreadsheets and generates insights', status: 'active', createdAt: '2024-03-12', conversations: 89, accuracy: 91 },
  { id: '3', name: 'Content Writer', description: 'Creates blog posts and social media content', status: 'paused', createdAt: '2024-03-10', conversations: 234, accuracy: 88 },
]

const mockHistory = [
  { id: '1', agent: 'Customer Support Agent', action: 'Resolved ticket #1234', timestamp: '2024-03-19 10:30' },
  { id: '2', agent: 'Data Analyst', action: 'Generated Q1 report', timestamp: '2024-03-19 09:15' },
  { id: '3', agent: 'Content Writer', action: 'Created 3 blog posts', timestamp: '2024-03-18 16:45' },
  { id: '4', agent: 'Customer Support Agent', action: 'Handled 12 inquiries', timestamp: '2024-03-18 14:20' },
]

export const agentService = {
  getAll: async () => { await new Promise(r => setTimeout(r, 300)); return { data: mockAgents } },
  getById: async (id) => { await new Promise(r => setTimeout(r, 200)); return { data: mockAgents.find(a => a.id === id) } },
  create: async (data) => { await new Promise(r => setTimeout(r, 500)); return { data: { id: Date.now().toString(), ...data, status: 'active', createdAt: new Date().toISOString() } } },
}

export const historyService = {
  getAll: async () => { await new Promise(r => setTimeout(r, 200)); return { data: mockHistory } },
}

export const chatService = {
  sendMessage: async (_agentId, _message) => {
    await new Promise(r => setTimeout(r, 800))
    const responses = [
      "I understand your request. Let me help you with that.",
      "Based on my analysis, here's what I found...",
      "I've processed your input. Here are the results.",
      "Great question! Here's what you need to know.",
    ]
    return { data: { response: responses[Math.floor(Math.random() * responses.length)] } }
  },
}

export const knowledgeService = {
  upload: async (files) => { await new Promise(r => setTimeout(r, 800)); return { data: { success: true, filesProcessed: files.length } } },
}

export default api
`,

  // Pages
  'src/pages/LandingPage.jsx': `import { Link } from 'react-router-dom'
import { Sparkles, Zap, Shield, Cpu, ArrowRight, Bot, Database, MessageSquare } from 'lucide-react'
import Button from '../components/common/Button'
import WorkflowPreview from '../components/workflow/WorkflowPreview'

const features = [
  { icon: Zap, title: 'No-Code Builder', description: 'Create powerful AI agents using simple English.' },
  { icon: Shield, title: 'Enterprise Ready', description: 'Built-in security and compliance for business use.' },
  { icon: Cpu, title: 'Smart Memory', description: 'Agents learn and improve from every interaction.' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-dark-800/50 backdrop-blur-xl bg-dark-950/85">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">AgentForge</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-dark-300 hover:text-white transition-colors">Features</a>
            <a href="#workflow" className="text-dark-300 hover:text-white transition-colors">How it Works</a>
            <Link to="/dashboard">
              <Button variant="primary">Launch App</Button>
            </Link>
          </nav>
        </div>
      </header>

      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-800 border border-dark-700 mb-8">
            <Sparkles className="w-4 h-4 text-primary-400" />
            <span className="text-sm text-dark-300">Next-Gen AI Agent Platform</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Build AI Agents with
            <span className="block gradient-text">Plain English</span>
          </h1>
          <p className="text-xl text-dark-400 max-w-2xl mx-auto mb-10">
            Transform ideas into powerful AI agents. No coding required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/builder">
              <Button variant="gradient" size="lg" className="inline-flex items-center gap-2">
                Start Building <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button variant="secondary" size="lg">View Dashboard</Button>
            </Link>
          </div>

          <div className="relative mt-16 h-48">
            <div className="absolute left-1/4 top-0 fade-in">
              <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center shadow-lg shadow-primary-500/30">
                <Bot className="w-8 h-8 text-white" />
              </div>
            </div>
            <div className="absolute right-1/4 top-10 fade-in" style={{ animationDelay: '120ms' }}>
              <div className="w-14 h-14 rounded-2xl bg-accent-600 flex items-center justify-center shadow-lg shadow-accent-500/30">
                <Database className="w-7 h-7 text-white" />
              </div>
            </div>
            <div className="absolute left-1/3 top-20 fade-in" style={{ animationDelay: '240ms' }}>
              <div className="w-12 h-12 rounded-xl bg-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-20 px-6 bg-dark-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Everything You Need</h2>
            <p className="text-dark-400 max-w-2xl mx-auto">Tools designed for everyone, from beginners to experts</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((f, idx) => (
              <div key={f.title} className="glass-card rounded-2xl p-8 hover:border-primary-500/30 transition-colors fade-in" style={{ animationDelay: \`\${idx * 80}ms\` }}>
                <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mb-6">
                  <f.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{f.title}</h3>
                <p className="text-dark-400">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="workflow" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">How AgentForge Works</h2>
            <p className="text-dark-400">From input to intelligent output in four steps</p>
          </div>
          <WorkflowPreview />
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass-card rounded-3xl p-12 border-primary-500/20 fade-in">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to build your first agent?</h2>
            <p className="text-dark-400 mb-8 max-w-xl mx-auto">Join builders shipping intelligent AI agents without writing code.</p>
            <Link to="/builder">
              <Button variant="gradient" size="lg" className="inline-flex items-center gap-2">
                Get Started Free <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-dark-800 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary-400" />
            <span className="font-semibold gradient-text">AgentForge</span>
          </div>
          <p className="text-dark-500 text-sm">© 2024 AgentForge. Hackathon demo.</p>
        </div>
      </footer>
    </div>
  )
}
`,

  'src/pages/Dashboard.jsx': `import { useEffect, useState } from 'react'
import { Plus, Bot, MessageSquare, TrendingUp, MoreVertical, Play, Pause, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import StatCard from '../components/common/StatCard'
import { agentService } from '../services/api'

export default function Dashboard() {
  const [agents, setAgents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => { loadAgents() }, [])

  const loadAgents = async () => {
    setLoading(true)
    const { data } = await agentService.getAll()
    setAgents(data)
    setLoading(false)
  }

  const stats = [
    { label: 'Total Agents', value: agents.length, icon: Bot, color: 'text-primary-400' },
    { label: 'Conversations', value: agents.reduce((a, b) => a + b.conversations, 0), icon: MessageSquare, color: 'text-accent-500' },
    { label: 'Avg. Accuracy', value: \`\${Math.round(agents.reduce((a, b) => a + b.accuracy, 0) / (agents.length || 1))}%\`, icon: TrendingUp, color: 'text-teal-400' },
  ]

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-dark-400">Manage and monitor your AI agents</p>
          </div>
          <Link to="/builder">
            <Button variant="gradient" className="inline-flex items-center gap-2">
              <Plus className="w-5 h-5" /> New Agent
            </Button>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {stats.map((s, i) => <StatCard key={i} {...s} />)}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading && [1,2,3].map((k) => (
            <div key={k} className="glass-card rounded-xl p-6 animate-pulse">
              <div className="h-12 bg-dark-700 rounded-lg mb-4" />
              <div className="h-4 bg-dark-700 rounded w-3/4 mb-2" />
              <div className="h-4 bg-dark-700 rounded w-1/2" />
            </div>
          ))}
          {!loading && agents.map((agent) => (
            <Card key={agent.id} className="group">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-2">
                  <span className={\`px-2 py-1 rounded-full text-xs font-medium \${agent.status === 'active' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}\`}>
                    {agent.status}
                  </span>
                  <button className="p-1 rounded hover:bg-dark-700 text-dark-400 hover:text-white transition-colors opacity-0 group-hover:opacity-100">
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{agent.name}</h3>
              <p className="text-sm text-dark-400 mb-4 line-clamp-2">{agent.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-dark-500">{agent.conversations} conversations</span>
                <span className="text-primary-400">{agent.accuracy}% accuracy</span>
              </div>
              <div className="flex gap-2 mt-4 pt-4 border-t border-dark-700">
                <Link to={\`/chat/\${agent.id}\`} className="flex-1">
                  <Button variant="secondary" className="w-full text-sm">
                    <MessageSquare className="w-4 h-4 mr-2 inline" /> Chat
                  </Button>
                </Link>
                <button className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-white transition-colors">
                  {agent.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-red-400 transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </Card>
          ))}
          {!loading && (
            <Link to="/builder">
              <div className="glass-card rounded-xl p-6 border-2 border-dashed border-dark-600 hover:border-primary-500 transition-colors cursor-pointer h-full flex flex-col items-center justify-center min-h-[260px]">
                <div className="w-16 h-16 rounded-2xl bg-dark-700 flex items-center justify-center mb-4">
                  <Plus className="w-8 h-8 text-dark-400" />
                </div>
                <p className="text-lg font-medium text-dark-400">Create New Agent</p>
              </div>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
`,

  'src/pages/KnowledgeBase.jsx': `import { useState } from 'react'
import { Database, Upload, FileText, Search, Trash2 } from 'lucide-react'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import FileUpload from '../components/knowledge/FileUpload'
import { knowledgeService } from '../services/api'

const existing = [
  { id: '1', name: 'Company FAQ.pdf', size: '2.4 MB', uploadedAt: '2024-03-15', type: 'pdf' },
  { id: '2', name: 'Product Manual.docx', size: '5.1 MB', uploadedAt: '2024-03-14', type: 'docx' },
  { id: '3', name: 'Support Guidelines.txt', size: '45 KB', uploadedAt: '2024-03-12', type: 'txt' },
]

export default function KnowledgeBase() {
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const [documents, setDocuments] = useState(existing)
  const [search, setSearch] = useState('')

  const handleUpload = async () => {
    if (!files.length) return
    setUploading(true)
    await knowledgeService.upload(files)
    const newDocs = files.map(f => ({ id: f.id, name: f.file.name, size: \`\${(f.file.size / 1024).toFixed(1)} KB\`, uploadedAt: new Date().toISOString().split('T')[0], type: f.file.name.split('.').pop() }))
    setDocuments(prev => [...newDocs, ...prev])
    setFiles([])
    setUploading(false)
  }

  const filtered = documents.filter(d => d.name.toLowerCase().includes(search.toLowerCase()))

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Knowledge Base</h1>
            <p className="text-dark-400">Upload documents to train your AI agents</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800 border border-dark-700">
              <Database className="w-5 h-5 text-primary-400" />
              <span className="text-dark-300">{documents.length} docs</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center">
                <Upload className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">Upload Documents</h2>
                <p className="text-sm text-dark-400">Add files to your knowledge base</p>
              </div>
            </div>
            <FileUpload files={files} setFiles={setFiles} />
            {files.length > 0 && (
              <div className="mt-6 flex justify-end">
                <Button variant="gradient" onClick={handleUpload} disabled={uploading} className="inline-flex items-center gap-2">
                  {uploading ? 'Uploading...' : (<><Upload className="w-4 h-4" />Upload {files.length} file{files.length > 1 ? 's' : ''}</>)}
                </Button>
              </div>
            )}
          </Card>

          <Card>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white">Your Documents</h2>
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 pr-4 py-2 rounded-lg bg-dark-700 border border-dark-600 text-white placeholder-dark-400 text-sm focus:outline-none focus:border-primary-500"
                  placeholder="Search..."
                />
              </div>
            </div>
            <div className="space-y-3 max-h-[400px] overflow-y-auto">
              {filtered.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-4 rounded-lg bg-dark-800 hover:bg-dark-700 transition-colors group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-dark-700 flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary-400" />
                    </div>
                    <div>
                      <p className="font-medium text-white">{doc.name}</p>
                      <p className="text-xs text-dark-400">{doc.size} • {doc.uploadedAt}</p>
                    </div>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-dark-600 text-dark-400 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="text-center py-8">
                  <FileText className="w-12 h-12 text-dark-600 mx-auto mb-3" />
                  <p className="text-dark-400">No documents found</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
`,

  'src/pages/AgentChat.jsx': `import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Bot, Settings, RefreshCw } from 'lucide-react'
import ChatMessage from '../components/chat/ChatMessage'
import ChatInput from '../components/chat/ChatInput'
import { chatService, agentService } from '../services/api'

export default function AgentChat() {
  const { agentId } = useParams()
  const [messages, setMessages] = useState([{ id: '1', text: "Hello! I'm your AI assistant. How can I help you today?", isUser: false }])
  const [agent, setAgent] = useState(null)
  const [isTyping, setIsTyping] = useState(false)
  const endRef = useRef(null)

  useEffect(() => { if (agentId) loadAgent() }, [agentId])
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, isTyping])

  const loadAgent = async () => {
    const { data } = await agentService.getById(agentId)
    setAgent(data)
  }

  const handleSend = async (text) => {
    setMessages(prev => [...prev, { id: Date.now().toString(), text, isUser: true }])
    setIsTyping(true)
    const { data } = await chatService.sendMessage(agentId, text)
    setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), text: data.response, isUser: false }])
    setIsTyping(false)
  }

  const handleClear = () => setMessages([{ id: '1', text: "Hello! I'm your AI assistant. How can I help you today?", isUser: false }])

  return (
    <div className="h-screen flex flex-col">
      <div className="glass-card border-b border-dark-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">{agent?.name || 'AI Assistant'}</h2>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-dark-400">Online</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={handleClear} className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-white transition-colors">
              <RefreshCw className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-white transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((m) => (
          <ChatMessage key={m.id} message={m.text} isUser={m.isUser} />
        ))}
        {isTyping && (
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="glass-card rounded-2xl rounded-tl-md px-4 py-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-dark-400 animate-pulse" />
                <div className="w-2 h-2 rounded-full bg-dark-400 animate-pulse" style={{ animationDelay: '120ms' }} />
                <div className="w-2 h-2 rounded-full bg-dark-400 animate-pulse" style={{ animationDelay: '240ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      <div className="p-4 border-t border-dark-700">
        <div className="max-w-4xl mx-auto">
          <ChatInput onSend={handleSend} />
        </div>
      </div>
    </div>
  )
}
`,

  'src/pages/History.jsx': `import { useEffect, useState } from 'react'
import { Clock, Bot, Filter, Search, ChevronRight } from 'lucide-react'
import Card from '../components/common/Card'
import { historyService } from '../services/api'

export default function History() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')

  useEffect(() => { loadHistory() }, [])

  const loadHistory = async () => {
    const { data } = await historyService.getAll()
    setHistory(data)
    setLoading(false)
  }

  const filtered = history.filter(item => {
    const matchesSearch = item.action.toLowerCase().includes(search.toLowerCase()) || item.agent.toLowerCase().includes(search.toLowerCase())
    const matchesFilter = filter === 'all' || item.agent.toLowerCase().includes(filter.toLowerCase())
    return matchesSearch && matchesFilter
  })

  const uniqueAgents = [...new Set(history.map(h => h.agent))]

  return (
    <div className="p-8">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">History</h1>
            <p className="text-dark-400">View past agent actions and interactions</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800 border border-dark-700">
            <Clock className="w-5 h-5 text-primary-400" />
            <span className="text-dark-300">{history.length} actions</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-400 focus:outline-none focus:border-primary-500"
              placeholder="Search history..."
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-dark-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white focus:outline-none focus:border-primary-500"
            >
              <option value="all">All Agents</option>
              {uniqueAgents.map(agent => (<option key={agent} value={agent}>{agent}</option>))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card rounded-xl p-6 animate-pulse">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-dark-700 rounded-xl" />
                  <div className="flex-1">
                    <div className="h-4 bg-dark-700 rounded w-1/4 mb-2" />
                    <div className="h-4 bg-dark-700 rounded w-3/4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-dark-700" />
            <div className="space-y-4">
              {filtered.map((item, index) => (
                <div key={item.id} className="relative fade-in" style={{ animationDelay: \`\${index * 70}ms\` }}>
                  <div className="absolute left-4 top-6 w-5 h-5 rounded-full gradient-bg border-4 border-dark-950 z-10" />
                  <Card className="ml-12 group cursor-pointer hover:border-primary-500/30">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-dark-700 flex items-center justify-center">
                          <Bot className="w-6 h-6 text-primary-400" />
                        </div>
                        <div>
                          <p className="font-semibold text-white mb-1">{item.agent}</p>
                          <p className="text-dark-400">{item.action}</p>
                          <p className="text-sm text-dark-500 mt-2">{item.timestamp}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-dark-500 group-hover:text-primary-400 transition-colors" />
                    </div>
                  </Card>
                </div>
              ))}
              {filtered.length === 0 && (
                <div className="text-center py-12">
                  <Clock className="w-16 h-16 text-dark-600 mx-auto mb-4" />
                  <p className="text-xl text-dark-400 mb-2">No history found</p>
                  <p className="text-dark-500">Try adjusting your search or filters</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
`,

  'src/pages/AgentBuilder.jsx': `import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Wand2, Settings, ArrowRight, CheckCircle } from 'lucide-react'
import Button from '../components/common/Button'
import WorkflowPreview from '../components/workflow/WorkflowPreview'
import { agentService } from '../services/api'

const suggestions = [
  "Create a customer support agent that can answer FAQs and handle complaints",
  "Build an agent that analyzes CSV files and generates reports",
  "Make an agent that writes social media posts based on my brand voice",
  "Design an agent to schedule meetings and manage my calendar",
]

export default function AgentBuilder() {
  const navigate = useNavigate()
  const [prompt, setPrompt] = useState('')
  const [agentName, setAgentName] = useState('')
  const [isCreating, setIsCreating] = useState(false)
  const [step, setStep] = useState(1)

  const handleCreate = async () => {
    if (!prompt.trim() || !agentName.trim()) return
    setIsCreating(true)
    await agentService.create({ name: agentName, description: prompt })
    setIsCreating(false)
    setStep(3)
    setTimeout(() => navigate('/dashboard'), 1500)
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-800 border border-dark-700 mb-6">
            <Wand2 className="w-4 h-4 text-primary-400" />
            <span className="text-sm text-dark-300">AI Agent Builder</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Create Your AI Agent</h1>
          <p className="text-dark-400 max-w-xl mx-auto">Describe what you want your agent to do in plain English.</p>
        </div>

        <div className="flex items-center justify-center gap-4 mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={\`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors \${step >= s ? 'gradient-bg text-white' : 'bg-dark-800 text-dark-400'}\`}>
                {step > s ? <CheckCircle className="w-5 h-5" /> : s}
              </div>
              {s < 3 && <div className={\`w-16 h-1 rounded \${step > s ? 'gradient-bg' : 'bg-dark-700'}\`} />}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div className="space-y-6 fade-in">
            <div className="glass-card rounded-2xl p-8">
              <label className="block text-lg font-medium text-white mb-4">Describe your agent</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Tell us what you want your AI agent to do..."
                className="w-full h-48 bg-dark-800 border border-dark-700 rounded-xl p-4 text-white placeholder-dark-500 resize-none focus:outline-none focus:border-primary-500 transition-colors"
              />
              <div className="mt-6">
                <p className="text-sm text-dark-400 mb-3">Try these examples:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((s, i) => (
                    <button
                      key={i}
                      onClick={() => setPrompt(s)}
                      className="px-3 py-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-sm text-dark-300 hover:text-white transition-colors"
                    >
                      {s.slice(0, 48)}...
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-end">
              <Button variant="gradient" onClick={() => prompt.trim() && setStep(2)} disabled={!prompt.trim()} className="inline-flex items-center gap-2">
                Continue <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 fade-in">
            <div className="glass-card rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Settings className="w-5 h-5 text-primary-400" />
                <h2 className="text-lg font-medium text-white">Configure Your Agent</h2>
              </div>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-dark-300 mb-2">Agent Name</label>
                  <input
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    placeholder="e.g., Customer Support Bot"
                    className="w-full bg-dark-800 border border-dark-700 rounded-xl px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-300 mb-2">Description Preview</label>
                  <div className="bg-dark-800 border border-dark-700 rounded-xl p-4 text-dark-400 min-h-[80px]">
                    {prompt || 'Your description will appear here.'}
                  </div>
                </div>
              </div>
            </div>
            <WorkflowPreview />
            <div className="flex justify-between">
              <Button variant="ghost" onClick={() => setStep(1)}>Back</Button>
              <Button variant="gradient" onClick={handleCreate} disabled={!agentName.trim() || isCreating} className="inline-flex items-center gap-2">
                {isCreating ? 'Creating...' : (<><Sparkles className="w-4 h-4" />Create Agent</>)}
              </Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center fade-in">
            <div className="glass-card rounded-2xl p-12">
              <div className="w-24 h-24 rounded-full gradient-bg flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">Agent Created Successfully!</h2>
              <p className="text-dark-400 mb-6">Redirecting you to the dashboard...</p>
              <div className="w-48 h-1 bg-dark-700 rounded-full mx-auto overflow-hidden">
                <div className="h-full gradient-bg animate-pulse" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
`,

  // Placeholders
  'src/hooks/.gitkeep': '',
  'src/assets/.gitkeep': '',

  // Public
  'public/vite.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 257"><defs><linearGradient id="a" x1="-.828%" x2="57.636%" y1="7.652%" y2="78.411%"><stop offset="0%" stop-color="#41D1FF"/><stop offset="100%" stop-color="#BD34FE"/></linearGradient><linearGradient id="b" x1="43.376%" x2="50.316%" y1="2.242%" y2="89.03%"><stop offset="0%" stop-color="#FFBD4F"/><stop offset="100%" stop-color="#FF980E"/></linearGradient></defs><path fill="url(#a)" d="M255.153 37.938 134.897 252.976c-2.483 4.44-8.862 4.466-11.382.048L.875 37.958c-2.746-4.814 1.371-10.646 6.827-9.67l120.385 21.517a6.537 6.537 0 0 0 2.322-.004l117.867-21.483c5.438-.991 9.574 4.796 6.877 9.62Z"/><path fill="url(#b)" d="m185.432.063-88.992 17.438a3.268 3.268 0 0 0-2.634 3.014l-5.474 92.456a3.268 3.268 0 0 0 3.997 3.378l24.777-5.718c2.318-.535 4.413 1.507 3.936 3.838l-7.361 36.047c-.495 2.426 1.782 4.5 4.151 3.78l15.304-4.649c2.372-.72 4.652 1.36 4.15 3.788l-11.698 56.621c-.732 3.542 3.979 5.473 5.943 2.437l1.313-2.028 72.516-144.72c1.215-2.423-.88-5.186-3.54-4.672l-25.505 4.922c-2.396.462-4.435-1.77-3.759-4.114l16.646-57.705c.677-2.35-1.37-4.583-3.769-4.113Z"/></svg>`,
}

Object.entries(files).forEach(([filePath, content]) => {
  const full = path.join(__dirname, filePath)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, content)
  console.log('Created:', filePath)
})

console.log('\\nAll files created. Next steps:\\n1) npm install\\n2) npm run dev')
