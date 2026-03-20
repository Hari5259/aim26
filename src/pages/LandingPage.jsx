import { Link } from 'react-router-dom'
import {
  Bot, Zap, MessageSquare, ShieldCheck, Clock,
  ArrowRight, ChevronRight, Sparkles, Users, FileText,
  Brain, Headphones
} from 'lucide-react'
import { motion } from 'framer-motion'

const FEATURES = [
  {
    icon: MessageSquare,
    title: 'Instant Answers',
    description: 'Get help with IT, HR, policies, and more in seconds, not hours.',
  },
  {
    icon: Brain,
    title: 'Smart Context',
    description: 'AI remembers your history and understands your specific needs.',
  },
  {
    icon: FileText,
    title: 'Knowledge Base',
    description: 'Access company documents and policies through natural conversation.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Private',
    description: 'Your conversations are encrypted and confidential.',
  },
]

const USE_CASES = [
  { icon: '🔐', title: 'Password Resets', desc: 'Self-service password help' },
  { icon: '🏖️', title: 'PTO Requests', desc: 'Check balances, submit requests' },
  { icon: '💼', title: 'Expense Reports', desc: 'Guidance on submissions' },
  { icon: '📅', title: 'Meeting Scheduling', desc: 'Find times, book rooms' },
  { icon: '📧', title: 'Email Drafting', desc: 'Professional email help' },
  { icon: '🛠️', title: 'IT Support', desc: 'Troubleshooting assistance' },
]

export default function LandingPage() {
  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="text-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm mb-6">
            <Sparkles size={16} />
            Your AI-Powered Workplace Assistant
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Get Help <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Instantly</span>
            <br />No More Waiting
          </h1>

          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Ask questions about IT, HR, policies, or anything work-related. Your AI assistant is available 24/7 and responds in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/chat"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium text-lg transition-colors"
            >
              <Bot size={22} />
              Start Chatting
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/dashboard"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-600 hover:border-gray-500 rounded-xl font-medium text-lg transition-colors"
            >
              View Dashboard
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Quick Access */}
      <section>
        <h2 className="text-xl font-semibold text-center mb-6">What can I help you with?</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {USE_CASES.map((item, i) => (
            <Link
              key={item.title}
              to="/chat"
              className="p-4 bg-gray-800/50 border border-gray-700 rounded-xl hover:border-blue-500/50 hover:bg-gray-800 transition-all text-center group"
            >
              <span className="text-2xl mb-2 block">{item.icon}</span>
              <p className="font-medium text-sm mb-1">{item.title}</p>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section>
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold mb-2">Why Use AgentForge?</h2>
          <p className="text-gray-400">Built to make your workday easier</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-6 bg-gray-800/30 border border-gray-700 rounded-xl"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-4">
                <feature.icon size={24} className="text-blue-400" />
              </div>
              <h3 className="font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-400">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-800/30 rounded-2xl p-8">
        <div className="grid grid-cols-3 gap-8 text-center">
          <div>
            <p className="text-3xl font-bold text-blue-400 mb-1">&lt; 3s</p>
            <p className="text-sm text-gray-400">Average Response Time</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-purple-400 mb-1">24/7</p>
            <p className="text-sm text-gray-400">Always Available</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-green-400 mb-1">95%</p>
            <p className="text-sm text-gray-400">Satisfaction Rate</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center">
        <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-10">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-6">
            <Bot size={32} />
          </div>
          <h2 className="text-2xl font-bold mb-3">Ready to get started?</h2>
          <p className="text-gray-400 mb-6 max-w-md mx-auto">
            Stop waiting on hold or searching through endless documents. Ask your AI assistant anything.
          </p>
          <Link
            to="/chat"
            className="inline-flex items-center gap-2 px-8 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-medium text-lg transition-colors"
          >
            <Zap size={20} />
            Ask a Question Now
          </Link>
        </div>
      </section>
    </div>
  )
}
