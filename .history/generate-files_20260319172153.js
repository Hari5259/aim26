const fs = require('fs');
const path = require('path');

const files = {
  // index.css
  'src/index.css': `@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
  background-color: #0f0f12;
  color: #e5e5e5;
  min-height: 100vh;
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #1a1a1f;
}

::-webkit-scrollbar-thumb {
  background: #32323b;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #434351;
}

.gradient-text {
  background: linear-gradient(135deg, #0ea5e9 0%, #a855f7 50%, #0ea5e9 100%);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: gradient 8s linear infinite;
}

.glass-card {
  background: rgba(26, 26, 31, 0.8);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(50, 50, 59, 0.5);
}

.gradient-bg {
  background: linear-gradient(135deg, #0ea5e9 0%, #a855f7 100%);
}`,

  // main.jsx
  'src/main.jsx': `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`,

  // App.jsx
  'src/App.jsx': `import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import LandingPage from './pages/LandingPage'
import AgentBuilder from './pages/AgentBuilder'
import Dashboard from './pages/Dashboard'
import KnowledgeBase from './pages/KnowledgeBase'
import AgentChat from './pages/AgentChat'
import History from './pages/History'

function App() {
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

export default App`,

  // MainLayout.jsx
  'src/layouts/MainLayout.jsx': `import { Outlet } from 'react-router-dom'
import Sidebar from '../components/common/Sidebar'

export default function MainLayout() {
  return (
    <div className="flex h-screen bg-dark-950">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  )
}`,

  // Sidebar.jsx
  'src/components/common/Sidebar.jsx': `import { NavLink } from 'react-router-dom'
import { Home, PlusCircle, LayoutDashboard, Database, MessageSquare, History, Sparkles } from 'lucide-react'

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/builder', icon: PlusCircle, label: 'Create Agent' },
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/knowledge', icon: Database, label: 'Knowledge Base' },
  { to: '/chat', icon: MessageSquare, label: 'Chat' },
  { to: '/history', icon: History, label: 'History' },
]

export default function Sidebar() {
  return (
    <aside className="w-64 bg-dark-900 border-r border-dark-700 flex flex-col">
      <div className="p-6 border-b border-dark-700">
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
              \`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 \${
                isActive
                  ? 'bg-primary-600/20 text-primary-400 border border-primary-600/30'
                  : 'text-dark-300 hover:bg-dark-800 hover:text-white'
              }\`
            }
          >
            <Icon className="w-5 h-5" />
            <span className="font-medium">{label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-dark-700">
        <div className="glass-card rounded-lg p-4">
          <p className="text-sm text-dark-300 mb-2">Need help?</p>
          <button className="w-full py-2 px-4 rounded-lg bg-primary-600 hover:bg-primary-500 text-white text-sm font-medium transition-colors">
            View Docs
          </button>
        </div>
      </div>
    </aside>
  )
}`,

  // Button.jsx
  'src/components/common/Button.jsx': `import { motion } from 'framer-motion'

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) {
  const variants = {
    primary: 'bg-primary-600 hover:bg-primary-500 text-white',
    secondary: 'bg-dark-700 hover:bg-dark-600 text-white border border-dark-600',
    gradient: 'gradient-bg hover:opacity-90 text-white',
    ghost: 'hover:bg-dark-800 text-dark-300 hover:text-white',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={\`rounded-lg font-medium transition-all duration-200 \${variants[variant]} \${sizes[size]} \${className}\`}
      {...props}
    >
      {children}
    </motion.button>
  )
}`,

  // Card.jsx
  'src/components/common/Card.jsx': `import { motion } from 'framer-motion'

export default function Card({ children, className = '', hover = true, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hover ? { scale: 1.02, y: -5 } : {}}
      className={\`glass-card rounded-xl p-6 \${className}\`}
      {...props}
    >
      {children}
    </motion.div>
  )
}`,

  // Modal.jsx
  'src/components/common/Modal.jsx': `import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

export default function Modal({ isOpen, onClose, title, children }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg z-50"
          >
            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-white">{title}</h2>
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}`,

  // WorkflowPreview.jsx
  'src/components/workflow/WorkflowPreview.jsx': `import { motion } from 'framer-motion'
import { MessageSquare, Database, Brain, Cpu, ArrowRight } from 'lucide-react'

const steps = [
  { icon: MessageSquare, label: 'Input', color: 'from-blue-500 to-cyan-500' },
  { icon: Database, label: 'Knowledge', color: 'from-cyan-500 to-teal-500' },
  { icon: Brain, label: 'Memory', color: 'from-teal-500 to-purple-500' },
  { icon: Cpu, label: 'Agent Output', color: 'from-purple-500 to-pink-500' },
]

export default function WorkflowPreview() {
  return (
    <div className="glass-card rounded-2xl p-8">
      <h3 className="text-lg font-semibold text-white mb-6 text-center">Agent Workflow Pipeline</h3>
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <motion.div
            key={step.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.15 }}
            className="flex items-center"
          >
            <div className="flex flex-col items-center">
              <motion.div
                whileHover={{ scale: 1.1 }}
                className={\`w-16 h-16 rounded-2xl bg-gradient-to-br \${step.color} flex items-center justify-center shadow-lg\`}
              >
                <step.icon className="w-8 h-8 text-white" />
              </motion.div>
              <span className="mt-3 text-sm font-medium text-dark-300">{step.label}</span>
            </div>
            {index < steps.length - 1 && (
              <div className="mx-4 flex items-center">
                <div className="w-12 h-0.5 bg-gradient-to-r from-dark-600 to-dark-500" />
                <ArrowRight className="w-4 h-4 text-dark-500 -ml-1" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}`,

  // ChatMessage.jsx
  'src/components/chat/ChatMessage.jsx': `import { motion } from 'framer-motion'
import { User, Bot } from 'lucide-react'

export default function ChatMessage({ message, isUser }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={\`flex gap-4 \${isUser ? 'flex-row-reverse' : ''}\`}
    >
      <div className={\`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 \${
        isUser ? 'bg-primary-600' : 'gradient-bg'
      }\`}>
        {isUser ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
      </div>
      <div className={\`max-w-[70%] rounded-2xl px-4 py-3 \${
        isUser 
          ? 'bg-primary-600 text-white rounded-tr-md' 
          : 'glass-card text-dark-100 rounded-tl-md'
      }\`}>
        <p className="text-sm leading-relaxed">{message}</p>
      </div>
    </motion.div>
  )
}`,

  // ChatInput.jsx
  'src/components/chat/ChatInput.jsx': `import { useState } from 'react'
import { Send, Paperclip, Mic } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ChatInput({ onSend }) {
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (message.trim()) {
      onSend(message)
      setMessage('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-white transition-colors"
        >
          <Paperclip className="w-5 h-5" />
        </button>
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          className="flex-1 bg-transparent text-white placeholder-dark-500 outline-none"
        />
        <button
          type="button"
          className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-white transition-colors"
        >
          <Mic className="w-5 h-5" />
        </button>
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="p-3 rounded-xl gradient-bg text-white"
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </div>
    </form>
  )
}`,

  // FileUpload.jsx
  'src/components/knowledge/FileUpload.jsx': `import { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import { Upload, FileText, X } from 'lucide-react'

export default function FileUpload({ files, setFiles }) {
  const onDrop = useCallback((acceptedFiles) => {
    setFiles(prev => [...prev, ...acceptedFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      progress: 0,
    }))])
  }, [setFiles])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'text/plain': ['.txt'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    }
  })

  const removeFile = (id) => {
    setFiles(prev => prev.filter(f => f.id !== id))
  }

  return (
    <div className="space-y-4">
      <motion.div
        {...getRootProps()}
        whileHover={{ scale: 1.01 }}
        className={\`border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-colors \${
          isDragActive 
            ? 'border-primary-500 bg-primary-500/10' 
            : 'border-dark-600 hover:border-dark-500'
        }\`}
      >
        <input {...getInputProps()} />
        <Upload className="w-12 h-12 mx-auto text-dark-400 mb-4" />
        <p className="text-lg font-medium text-white mb-2">
          {isDragActive ? 'Drop files here' : 'Drag & drop files here'}
        </p>
        <p className="text-sm text-dark-400">or click to browse</p>
        <p className="text-xs text-dark-500 mt-2">Supports PDF, TXT, DOC, DOCX</p>
      </motion.div>

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map(({ file, id }) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card rounded-lg p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-primary-400" />
                <div>
                  <p className="text-sm font-medium text-white">{file.name}</p>
                  <p className="text-xs text-dark-400">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <button
                onClick={() => removeFile(id)}
                className="p-1 rounded hover:bg-dark-700 text-dark-400 hover:text-red-400 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}`,

  // api.js (mock services)
  'src/services/api.js': `import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Mock data
const mockAgents = [
  {
    id: '1',
    name: 'Customer Support Agent',
    description: 'Handles customer inquiries and support tickets automatically',
    status: 'active',
    createdAt: '2024-03-15',
    conversations: 156,
    accuracy: 94,
  },
  {
    id: '2',
    name: 'Data Analyst',
    description: 'Analyzes spreadsheets and generates insights',
    status: 'active',
    createdAt: '2024-03-12',
    conversations: 89,
    accuracy: 91,
  },
  {
    id: '3',
    name: 'Content Writer',
    description: 'Creates blog posts and social media content',
    status: 'paused',
    createdAt: '2024-03-10',
    conversations: 234,
    accuracy: 88,
  },
]

const mockHistory = [
  { id: '1', agent: 'Customer Support Agent', action: 'Resolved ticket #1234', timestamp: '2024-03-19 10:30' },
  { id: '2', agent: 'Data Analyst', action: 'Generated Q1 report', timestamp: '2024-03-19 09:15' },
  { id: '3', agent: 'Content Writer', action: 'Created 3 blog posts', timestamp: '2024-03-18 16:45' },
  { id: '4', agent: 'Customer Support Agent', action: 'Handled 12 inquiries', timestamp: '2024-03-18 14:20' },
]

// Mock API methods
export const agentService = {
  getAll: async () => {
    await new Promise(resolve => setTimeout(resolve, 500))
    return { data: mockAgents }
  },
  
  getById: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return { data: mockAgents.find(a => a.id === id) }
  },
  
  create: async (data) => {
    await new Promise(resolve => setTimeout(resolve, 800))
    return { data: { id: Date.now().toString(), ...data, status: 'active', createdAt: new Date().toISOString() } }
  },
  
  delete: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 400))
    return { data: { success: true } }
  },
}

export const historyService = {
  getAll: async () => {
    await new Promise(resolve => setTimeout(resolve, 400))
    return { data: mockHistory }
  },
}

export const chatService = {
  sendMessage: async (agentId, message) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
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
  upload: async (files) => {
    await new Promise(resolve => setTimeout(resolve, 1500))
    return { data: { success: true, filesProcessed: files.length } }
  },
}

export default api`,

  // LandingPage.jsx
  'src/pages/LandingPage.jsx': `import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Zap, Shield, Cpu, ArrowRight, Bot, Database, MessageSquare } from 'lucide-react'
import Button from '../components/common/Button'
import WorkflowPreview from '../components/workflow/WorkflowPreview'

const features = [
  { icon: Zap, title: 'No-Code Builder', description: 'Create powerful AI agents using simple English descriptions' },
  { icon: Shield, title: 'Enterprise Ready', description: 'Built-in security and compliance for business use' },
  { icon: Cpu, title: 'Smart Memory', description: 'Agents learn and improve from every interaction' },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-950">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-dark-800/50 backdrop-blur-xl bg-dark-950/80">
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

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-800 border border-dark-700 mb-8">
              <Sparkles className="w-4 h-4 text-primary-400" />
              <span className="text-sm text-dark-300">Next-Gen AI Agent Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Build AI Agents with
              <span className="block gradient-text">Plain English</span>
            </h1>
            
            <p className="text-xl text-dark-400 max-w-2xl mx-auto mb-10">
              Transform your ideas into powerful AI agents. No coding required. 
              Just describe what you want, and AgentForge brings it to life.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/builder">
                <Button variant="gradient" size="lg" className="inline-flex items-center gap-2">
                  Start Building <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="secondary" size="lg">
                  View Dashboard
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Floating icons */}
          <div className="relative mt-20 h-64">
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-1/4 top-0"
            >
              <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center shadow-lg shadow-primary-500/30">
                <Bot className="w-8 h-8 text-white" />
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute right-1/4 top-10"
            >
              <div className="w-14 h-14 rounded-2xl bg-accent-600 flex items-center justify-center shadow-lg shadow-accent-500/30">
                <Database className="w-7 h-7 text-white" />
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute left-1/3 top-20"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/30">
                <MessageSquare className="w-6 h-6 text-white" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-dark-900/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Everything You Need to Build AI Agents
            </h2>
            <p className="text-dark-400 max-w-2xl mx-auto">
              Powerful tools designed for everyone, from beginners to experts
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="glass-card rounded-2xl p-8 hover:border-primary-500/30 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
                <p className="text-dark-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              How AgentForge Works
            </h2>
            <p className="text-dark-400">
              From input to intelligent output in four simple steps
            </p>
          </div>
          <WorkflowPreview />
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-3xl p-12 border-primary-500/20"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Build Your First Agent?
            </h2>
            <p className="text-dark-400 mb-8 max-w-xl mx-auto">
              Join thousands of users creating intelligent AI agents without writing a single line of code.
            </p>
            <Link to="/builder">
              <Button variant="gradient" size="lg" className="inline-flex items-center gap-2">
                Get Started Free <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-800 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary-400" />
            <span className="font-semibold gradient-text">AgentForge</span>
          </div>
          <p className="text-dark-500 text-sm">
            © 2024 AgentForge. Built for hackathon demo.
          </p>
        </div>
      </footer>
    </div>
  )
}`,

  // AgentBuilder.jsx
  'src/pages/AgentBuilder.jsx': `import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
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
    try {
      await agentService.create({
        name: agentName,
        description: prompt,
      })
      setStep(3)
      setTimeout(() => navigate('/dashboard'), 2000)
    } catch (error) {
      console.error('Error creating agent:', error)
    } finally {
      setIsCreating(false)
    }
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-dark-800 border border-dark-700 mb-6">
            <Wand2 className="w-4 h-4 text-primary-400" />
            <span className="text-sm text-dark-300">AI Agent Builder</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">
            Create Your AI Agent
          </h1>
          <p className="text-dark-400 max-w-xl mx-auto">
            Describe what you want your agent to do in plain English. 
            Our AI will handle the rest.
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={\`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors \${
                step >= s ? 'gradient-bg text-white' : 'bg-dark-800 text-dark-400'
              }\`}>
                {step > s ? <CheckCircle className="w-5 h-5" /> : s}
              </div>
              {s < 3 && <div className={\`w-16 h-1 rounded \${step > s ? 'gradient-bg' : 'bg-dark-700'}\`} />}
            </div>
          ))}
        </div>

        {/* Step 1: Describe */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-2xl p-8">
              <label className="block text-lg font-medium text-white mb-4">
                Describe your agent
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Tell us what you want your AI agent to do..."
                className="w-full h-48 bg-dark-800 border border-dark-700 rounded-xl p-4 text-white placeholder-dark-500 resize-none focus:outline-none focus:border-primary-500 transition-colors"
              />
              
              <div className="mt-6">
                <p className="text-sm text-dark-400 mb-3">Try these examples:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestions.map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => setPrompt(suggestion)}
                      className="px-3 py-2 rounded-lg bg-dark-700 hover:bg-dark-600 text-sm text-dark-300 hover:text-white transition-colors"
                    >
                      {suggestion.slice(0, 50)}...
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                variant="gradient"
                onClick={() => prompt.trim() && setStep(2)}
                disabled={!prompt.trim()}
                className="inline-flex items-center gap-2"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Configure */}
        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="glass-card rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <Settings className="w-5 h-5 text-primary-400" />
                <h2 className="text-lg font-medium text-white">Configure Your Agent</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-dark-300 mb-2">
                    Agent Name
                  </label>
                  <input
                    type="text"
                    value={agentName}
                    onChange={(e) => setAgentName(e.target.value)}
                    placeholder="e.g., Customer Support Bot"
                    className="w-full bg-dark-800 border border-dark-700 rounded-xl px-4 py-3 text-white placeholder-dark-500 focus:outline-none focus:border-primary-500 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-dark-300 mb-2">
                    Description Preview
                  </label>
                  <div className="bg-dark-800 border border-dark-700 rounded-xl p-4 text-dark-400">
                    {prompt}
                  </div>
                </div>
              </div>
            </div>

            <WorkflowPreview />

            <div className="flex justify-between">
              <Button variant="ghost" onClick={() => setStep(1)}>
                Back
              </Button>
              <Button
                variant="gradient"
                onClick={handleCreate}
                disabled={!agentName.trim() || isCreating}
                className="inline-flex items-center gap-2"
              >
                {isCreating ? (
                  <>Creating...</>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Create Agent
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Success */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="glass-card rounded-2xl p-12">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", delay: 0.2 }}
                className="w-24 h-24 rounded-full gradient-bg flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle className="w-12 h-12 text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold text-white mb-4">
                Agent Created Successfully!
              </h2>
              <p className="text-dark-400 mb-6">
                Redirecting you to the dashboard...
              </p>
              <div className="w-48 h-1 bg-dark-700 rounded-full mx-auto overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2 }}
                  className="h-full gradient-bg"
                />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}`,

  // Dashboard.jsx
  'src/pages/Dashboard.jsx': `import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Bot, MessageSquare, TrendingUp, MoreVertical, Play, Pause, Trash2 } from 'lucide-react'
import Card from '../components/common/Card'
import Button from '../components/common/Button'
import { agentService } from '../services/api'

export default function Dashboard() {
  const [agents, setAgents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAgents()
  }, [])

  const loadAgents = async () => {
    try {
      const { data } = await agentService.getAll()
      setAgents(data)
    } catch (error) {
      console.error('Error loading agents:', error)
    } finally {
      setLoading(false)
    }
  }

  const stats = [
    { label: 'Total Agents', value: agents.length, icon: Bot, color: 'text-primary-400' },
    { label: 'Conversations', value: agents.reduce((acc, a) => acc + a.conversations, 0), icon: MessageSquare, color: 'text-accent-400' },
    { label: 'Avg. Accuracy', value: \`\${Math.round(agents.reduce((acc, a) => acc + a.accuracy, 0) / agents.length || 0)}%\`, icon: TrendingUp, color: 'text-teal-400' },
  ]

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
            <p className="text-dark-400">Manage and monitor your AI agents</p>
          </div>
          <Link to="/builder">
            <Button variant="gradient" className="inline-flex items-center gap-2">
              <Plus className="w-5 h-5" />
              New Agent
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="flex items-center gap-4">
                <div className={\`w-14 h-14 rounded-xl bg-dark-700 flex items-center justify-center \${stat.color}\`}>
                  <stat.icon className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-sm text-dark-400">{stat.label}</p>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Agents Grid */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-white mb-4">Your Agents</h2>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-card rounded-xl p-6 animate-pulse">
                <div className="h-12 bg-dark-700 rounded-lg mb-4" />
                <div className="h-4 bg-dark-700 rounded w-3/4 mb-2" />
                <div className="h-4 bg-dark-700 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agents.map((agent, index) => (
              <motion.div
                key={agent.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
                      <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={\`px-2 py-1 rounded-full text-xs font-medium \${
                        agent.status === 'active' 
                          ? 'bg-green-500/20 text-green-400' 
                          : 'bg-yellow-500/20 text-yellow-400'
                      }\`}>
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
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Chat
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
              </motion.div>
            ))}

            {/* Add New Card */}
            <Link to="/builder">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                whileHover={{ scale: 1.02 }}
                className="glass-card rounded-xl p-6 border-2 border-dashed border-dark-600 hover:border-primary-500 transition-colors cursor-pointer h-full flex flex-col items-center justify-center min-h-[280px]"
              >
                <div className="w-16 h-16 rounded-2xl bg-dark-700 flex items-center justify-center mb-4">
                  <Plus className="w-8 h-8 text-dark-400" />
                </div>
                <p className="text-lg font-medium text-dark-400">Create New Agent</p>
              </motion.div>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}`,

  // KnowledgeBase.jsx
  'src/pages/KnowledgeBase.jsx': `import { useState } from 'react'
import { motion } from 'framer-motion'
import { Database, Upload, FileText, Search, Trash2 } from 'lucide-react'
import Button from '../components/common/Button'
import Card from '../components/common/Card'
import FileUpload from '../components/knowledge/FileUpload'
import { knowledgeService } from '../services/api'

const existingDocuments = [
  { id: '1', name: 'Company FAQ.pdf', size: '2.4 MB', uploadedAt: '2024-03-15', type: 'pdf' },
  { id: '2', name: 'Product Manual.docx', size: '5.1 MB', uploadedAt: '2024-03-14', type: 'docx' },
  { id: '3', name: 'Support Guidelines.txt', size: '45 KB', uploadedAt: '2024-03-12', type: 'txt' },
]

export default function KnowledgeBase() {
  const [files, setFiles] = useState([])
  const [uploading, setUploading] = useState(false)
  const [documents, setDocuments] = useState(existingDocuments)
  const [searchQuery, setSearchQuery] = useState('')

  const handleUpload = async () => {
    if (files.length === 0) return
    
    setUploading(true)
    try {
      await knowledgeService.upload(files)
      // Add uploaded files to documents list
      const newDocs = files.map(f => ({
        id: f.id,
        name: f.file.name,
        size: \`\${(f.file.size / 1024).toFixed(1)} KB\`,
        uploadedAt: new Date().toISOString().split('T')[0],
        type: f.file.name.split('.').pop(),
      }))
      setDocuments(prev => [...newDocs, ...prev])
      setFiles([])
    } catch (error) {
      console.error('Upload error:', error)
    } finally {
      setUploading(false)
    }
  }

  const filteredDocuments = documents.filter(doc =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Knowledge Base</h1>
            <p className="text-dark-400">Upload documents to train your AI agents</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-dark-800 border border-dark-700">
              <Database className="w-5 h-5 text-primary-400" />
              <span className="text-dark-300">{documents.length} documents</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card hover={false}>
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
                  <Button
                    variant="gradient"
                    onClick={handleUpload}
                    disabled={uploading}
                    className="inline-flex items-center gap-2"
                  >
                    {uploading ? (
                      'Uploading...'
                    ) : (
                      <>
                        <Upload className="w-4 h-4" />
                        Upload {files.length} file{files.length > 1 ? 's' : ''}
                      </>
                    )}
                  </Button>
                </div>
              )}
            </Card>
          </motion.div>

          {/* Documents List */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card hover={false}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-white">Your Documents</h2>
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 rounded-lg bg-dark-700 border border-dark-600 text-white placeholder-dark-400 text-sm focus:outline-none focus:border-primary-500"
                  />
                </div>
              </div>

              <div className="space-y-3 max-h-[400px] overflow-y-auto">
                {filteredDocuments.map((doc) => (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center justify-between p-4 rounded-lg bg-dark-800 hover:bg-dark-700 transition-colors group"
                  >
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
                  </motion.div>
                ))}

                {filteredDocuments.length === 0 && (
                  <div className="text-center py-8">
                    <FileText className="w-12 h-12 text-dark-600 mx-auto mb-3" />
                    <p className="text-dark-400">No documents found</p>
                  </div>
                )}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  )
}`,

  // AgentChat.jsx
  'src/pages/AgentChat.jsx': `import { useState, useRef, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Bot, Settings, RefreshCw } from 'lucide-react'
import ChatMessage from '../components/chat/ChatMessage'
import ChatInput from '../components/chat/ChatInput'
import { chatService, agentService } from '../services/api'

export default function AgentChat() {
  const { agentId } = useParams()
  const [messages, setMessages] = useState([
    { id: '1', text: "Hello! I'm your AI assistant. How can I help you today?", isUser: false }
  ])
  const [agent, setAgent] = useState(null)
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (agentId) {
      loadAgent()
    }
  }, [agentId])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const loadAgent = async () => {
    try {
      const { data } = await agentService.getById(agentId)
      setAgent(data)
    } catch (error) {
      console.error('Error loading agent:', error)
    }
  }

  const handleSend = async (text) => {
    const userMessage = { id: Date.now().toString(), text, isUser: true }
    setMessages(prev => [...prev, userMessage])
    setIsTyping(true)

    try {
      const { data } = await chatService.sendMessage(agentId, text)
      const botMessage = { id: (Date.now() + 1).toString(), text: data.response, isUser: false }
      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      console.error('Error sending message:', error)
    } finally {
      setIsTyping(false)
    }
  }

  const handleClear = () => {
    setMessages([
      { id: '1', text: "Hello! I'm your AI assistant. How can I help you today?", isUser: false }
    ])
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="glass-card border-b border-dark-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">
                {agent?.name || 'AI Assistant'}
              </h2>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-sm text-dark-400">Online</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleClear}
              className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-white transition-colors"
            >
              <RefreshCw className="w-5 h-5" />
            </button>
            <button className="p-2 rounded-lg hover:bg-dark-700 text-dark-400 hover:text-white transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((message) => (
          <ChatMessage
            key={message.id}
            message={message.text}
            isUser={message.isUser}
          />
        ))}
        
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-4"
          >
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <div className="glass-card rounded-2xl rounded-tl-md px-4 py-3">
              <div className="flex gap-1">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                  className="w-2 h-2 rounded-full bg-dark-400"
                />
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                  className="w-2 h-2 rounded-full bg-dark-400"
                />
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
                  className="w-2 h-2 rounded-full bg-dark-400"
                />
              </div>
            </div>
          </motion.div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-dark-700">
        <div className="max-w-4xl mx-auto">
          <ChatInput onSend={handleSend} />
        </div>
      </div>
    </div>
  )
}`,

  // History.jsx
  'src/pages/History.jsx': `import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Clock, Bot, Filter, Search, ChevronRight } from 'lucide-react'
import Card from '../components/common/Card'
import { historyService } from '../services/api'

export default function History() {
  const [history, setHistory] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    loadHistory()
  }, [])

  const loadHistory = async () => {
    try {
      const { data } = await historyService.getAll()
      setHistory(data)
    } catch (error) {
      console.error('Error loading history:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredHistory = history.filter(item => {
    const matchesSearch = item.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.agent.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filter === 'all' || item.agent.toLowerCase().includes(filter.toLowerCase())
    return matchesSearch && matchesFilter
  })

  const uniqueAgents = [...new Set(history.map(h => h.agent))]

  return (
    <div className="p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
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

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-dark-400" />
            <input
              type="text"
              placeholder="Search history..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-dark-800 border border-dark-700 text-white placeholder-dark-400 focus:outline-none focus:border-primary-500"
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
              {uniqueAgents.map(agent => (
                <option key={agent} value={agent}>{agent}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Timeline */}
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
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
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-dark-700" />

            <div className="space-y-4">
              {filteredHistory.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative"
                >
                  {/* Timeline dot */}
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
                </motion.div>
              ))}

              {filteredHistory.length === 0 && (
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
}`,

  // Placeholder files
  'src/hooks/.gitkeep': '',
  'src/assets/.gitkeep': '',
};

// Create all files
Object.entries(files).forEach(([filePath, content]) => {
  const fullPath = path.join(__dirname, filePath);
  const dir = path.dirname(fullPath);
  
  // Create directory if it doesn't exist
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  // Write file
  fs.writeFileSync(fullPath, content);
  console.log(\`Created: \${filePath}\`);
});

console.log('\\nAll files created successfully!');
