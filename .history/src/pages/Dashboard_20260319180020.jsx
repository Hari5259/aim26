import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  MessageSquare, Clock, CheckCircle, AlertCircle,
  TrendingUp, Users, Bot, ArrowRight, Zap,
  HelpCircle, FileText, Calendar, Settings
} from 'lucide-react'
import { motion } from 'framer-motion'

const STATS = [
  { label: 'Questions Answered', value: '1,247', change: '+12%', icon: MessageSquare, color: 'blue' },
  { label: 'Avg Response Time', value: '< 3s', change: '-40%', icon: Clock, color: 'green' },
  { label: 'Issues Resolved', value: '892', change: '+23%', icon: CheckCircle, color: 'purple' },
  { label: 'Active Users', value: '156', change: '+8%', icon: Users, color: 'orange' },
]

const RECENT_QUERIES = [
  { query: "How do I submit my expense report?", time: "2 min ago", resolved: true },
  { query: "VPN connection issues", time: "15 min ago", resolved: true },
  { query: "Where is the employee handbook?", time: "32 min ago", resolved: true },
  { query: "Password reset request", time: "1 hour ago", resolved: true },
  { query: "Meeting room booking help", time: "2 hours ago", resolved: false },
]

const QUICK_ACTIONS = [
  { label: 'Ask a Question', icon: HelpCircle, to: '/chat', color: 'from-blue-600 to-blue-700' },
  { label: 'Browse Knowledge Base', icon: FileText, to: '/knowledge', color: 'from-purple-600 to-purple-700' },
  { label: 'View History', icon: Clock, to: '/history', color: 'from-green-600 to-green-700' },
  { label: 'Create Agent', icon: Bot, to: '/builder', color: 'from-orange-600 to-orange-700' },
]

const POPULAR_TOPICS = [
  { topic: 'IT Support', queries: 423, trend: 'up' },
  { topic: 'HR Policies', queries: 312, trend: 'up' },
  { topic: 'Benefits', queries: 189, trend: 'stable' },
  { topic: 'Time Off', queries: 156, trend: 'up' },
  { topic: 'Onboarding', queries: 134, trend: 'down' },
]

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-gray-400">Welcome back! Here's what's happening.</p>
        </div>
        <Link
          to="/chat"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
        >
          <Zap size={18} />
          Quick Help
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-gray-800/50 border border-gray-700 rounded-xl p-4"
          >
            <div className="flex items-start justify-between">
              <div className={`p-2 rounded-lg bg-${stat.color}-500/20`}>
                <stat.icon size={20} className={`text-${stat.color}-400`} />
              </div>
              <span className={`text-sm ${stat.change.startsWith('+') ? 'text-green-400' : 'text-blue-400'}`}>
                {stat.change}
              </span>
            </div>
            <p className="text-2xl font-bold mt-3">{stat.value}</p>
            <p className="text-sm text-gray-400">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {QUICK_ACTIONS.map((action, i) => (
          <Link
            key={action.label}
            to={action.to}
            className={`p-4 rounded-xl bg-gradient-to-br ${action.color} hover:scale-[1.02] transition-transform flex flex-col gap-3`}
          >
            <action.icon size={24} />
            <div className="flex items-center justify-between">
              <span className="font-medium">{action.label}</span>
              <ArrowRight size={18} />
            </div>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Queries */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Recent Queries</h2>
            <Link to="/history" className="text-sm text-blue-400 hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {RECENT_QUERIES.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-gray-900/50 rounded-lg">
                {item.resolved ? (
                  <CheckCircle size={18} className="text-green-400 mt-0.5 flex-shrink-0" />
                ) : (
                  <AlertCircle size={18} className="text-yellow-400 mt-0.5 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{item.query}</p>
                  <p className="text-xs text-gray-500">{item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Popular Topics */}
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold">Popular Topics</h2>
            <Link to="/knowledge" className="text-sm text-blue-400 hover:underline">Manage</Link>
          </div>
          <div className="space-y-3">
            {POPULAR_TOPICS.map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-gray-900/50 rounded-lg">
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.topic}</p>
                  <p className="text-xs text-gray-500">{item.queries} queries this week</p>
                </div>
                <TrendingUp
                  size={18}
                  className={
                    item.trend === 'up' ? 'text-green-400' :
                    item.trend === 'down' ? 'text-red-400' : 'text-gray-400'
                  }
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Assistant Banner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 border border-blue-800/50 rounded-xl p-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Bot size={28} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg">Your AI Assistant is Ready</h3>
            <p className="text-gray-400 text-sm">Ask anything about IT, HR, policies, or get help with daily tasks.</p>
          </div>
          <Link
            to="/chat"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-lg font-medium transition-colors"
          >
            Start Chat
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
