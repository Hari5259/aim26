import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Clock, Search, Filter, MessageSquare, Trash2,
  ChevronRight, Calendar, Bot, CheckCircle, AlertCircle,
  Star, StarOff, MoreVertical, Eye
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const INITIAL_HISTORY = [
  {
    id: 1,
    title: 'Password Reset Help',
    preview: 'How do I reset my password for the company portal?',
    messages: 4,
    resolved: true,
    starred: true,
    date: '2024-03-19',
    time: '2:34 PM',
    agent: 'IT Support Bot',
  },
  {
    id: 2,
    title: 'VPN Connection Issues',
    preview: "I can't connect to the VPN from home. Getting error code 789.",
    messages: 6,
    resolved: true,
    starred: false,
    date: '2024-03-19',
    time: '11:15 AM',
    agent: 'IT Support Bot',
  },
  {
    id: 3,
    title: 'PTO Request Question',
    preview: 'What is the process to request PTO for next month?',
    messages: 3,
    resolved: true,
    starred: false,
    date: '2024-03-18',
    time: '4:22 PM',
    agent: 'HR Assistant',
  },
  {
    id: 4,
    title: 'Expense Report Submission',
    preview: 'Where do I submit my expense report and what are the deadlines?',
    messages: 5,
    resolved: true,
    starred: true,
    date: '2024-03-18',
    time: '10:08 AM',
    agent: 'General Assistant',
  },
  {
    id: 5,
    title: 'Meeting Room Booking',
    preview: 'How can I book Conference Room A for a team meeting?',
    messages: 4,
    resolved: false,
    starred: false,
    date: '2024-03-17',
    time: '3:45 PM',
    agent: 'General Assistant',
  },
  {
    id: 6,
    title: 'Benefits Enrollment',
    preview: 'When is the open enrollment period for health benefits?',
    messages: 7,
    resolved: true,
    starred: false,
    date: '2024-03-16',
    time: '9:30 AM',
    agent: 'HR Assistant',
  },
  {
    id: 7,
    title: 'Software Installation Help',
    preview: 'I need to install Adobe Creative Suite on my work laptop.',
    messages: 8,
    resolved: true,
    starred: false,
    date: '2024-03-15',
    time: '2:15 PM',
    agent: 'IT Support Bot',
  },
]

const FILTERS = ['All', 'Starred', 'Resolved', 'Pending']

export default function HistoryPage() {
  const [history, setHistory] = useState(INITIAL_HISTORY)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedConversation, setSelectedConversation] = useState(null)

  const toggleStar = (id) => {
    setHistory(prev => prev.map(h =>
      h.id === id ? { ...h, starred: !h.starred } : h
    ))
  }

  const deleteConversation = (id) => {
    setHistory(prev => prev.filter(h => h.id !== id))
  }

  const filteredHistory = history.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.preview.toLowerCase().includes(searchQuery.toLowerCase())

    if (activeFilter === 'All') return matchesSearch
    if (activeFilter === 'Starred') return matchesSearch && item.starred
    if (activeFilter === 'Resolved') return matchesSearch && item.resolved
    if (activeFilter === 'Pending') return matchesSearch && !item.resolved

    return matchesSearch
  })

  const groupedHistory = filteredHistory.reduce((groups, item) => {
    const date = item.date
    if (!groups[date]) groups[date] = []
    groups[date].push(item)
    return groups
  }, {})

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (dateStr === today.toISOString().split('T')[0]) return 'Today'
    if (dateStr === yesterday.toISOString().split('T')[0]) return 'Yesterday'
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Conversation History</h1>
          <p className="text-gray-400">Review past conversations and get context</p>
        </div>
        <Link
          to="/chat"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
        >
          <MessageSquare size={18} />
          New Chat
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search conversations..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="flex gap-2">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                activeFilter === filter
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
          <p className="text-2xl font-bold">{history.length}</p>
          <p className="text-sm text-gray-400">Total Conversations</p>
        </div>
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
          <p className="text-2xl font-bold text-green-400">{history.filter(h => h.resolved).length}</p>
          <p className="text-sm text-gray-400">Resolved</p>
        </div>
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-4">
          <p className="text-2xl font-bold text-yellow-400">{history.filter(h => h.starred).length}</p>
          <p className="text-sm text-gray-400">Starred</p>
        </div>
      </div>

      {/* History List */}
      <div className="space-y-6">
        {Object.entries(groupedHistory).map(([date, items]) => (
          <div key={date}>
            <div className="flex items-center gap-2 mb-3">
              <Calendar size={16} className="text-gray-500" />
              <h3 className="text-sm font-medium text-gray-400">{formatDate(date)}</h3>
            </div>

            <div className="space-y-2">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="group bg-gray-800/50 border border-gray-700 rounded-xl p-4 hover:border-gray-600 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                        <Bot size={20} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium truncate">{item.title}</h4>
                          {item.resolved ? (
                            <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                          ) : (
                            <AlertCircle size={16} className="text-yellow-400 flex-shrink-0" />
                          )}
                        </div>
                        <p className="text-sm text-gray-400 truncate mb-2">{item.preview}</p>
                        <div className="flex items-center gap-4 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <MessageSquare size={12} />
                            {item.messages} messages
                          </span>
                          <span>{item.agent}</span>
                          <span>{item.time}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => toggleStar(item.id)}
                          className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                        >
                          {item.starred ? (
                            <Star size={16} className="text-yellow-400 fill-yellow-400" />
                          ) : (
                            <StarOff size={16} className="text-gray-400" />
                          )}
                        </button>
                        <Link
                          to="/chat"
                          className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
                          title="Continue conversation"
                        >
                          <Eye size={16} className="text-gray-400" />
                        </Link>
                        <button
                          onClick={() => deleteConversation(item.id)}
                          className="p-2 hover:bg-red-500/20 text-gray-400 hover:text-red-400 rounded-lg transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}

        {filteredHistory.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Clock size={48} className="mx-auto mb-4 opacity-50" />
            <p>No conversations found</p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="mt-2 text-blue-400 text-sm hover:underline"
              >
                Clear search
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
