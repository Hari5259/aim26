import { useState, useRef, useEffect } from 'react'
import { Send, Bot, User, Sparkles, Loader2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const QUICK_PROMPTS = [
  "How do I reset my password?",
  "I need help with my timesheet",
  "Schedule a meeting for me",
  "What are the company policies on PTO?",
  "Help me write a professional email",
  "I'm having issues with my VPN",
]

// Simulated AI responses based on keywords
function generateResponse(message) {
  const lower = message.toLowerCase()

  if (lower.includes('password') || lower.includes('reset')) {
    return "To reset your password:\n\n1. Go to the company portal at portal.company.com\n2. Click 'Forgot Password'\n3. Enter your work email\n4. Check your inbox for a reset link\n5. Create a new password (min 12 characters, 1 uppercase, 1 number, 1 symbol)\n\nIf you're locked out, contact IT at ext. 4444 or submit a ticket."
  }

  if (lower.includes('timesheet') || lower.includes('hours')) {
    return "For timesheet help:\n\n**Submitting Hours:**\n- Log into Workday > Time > Enter Time\n- Select the correct week and fill in your hours\n- Submit by Friday 5 PM\n\n**Common Issues:**\n- Missing project codes? Contact your manager\n- Correction needed? Use 'Request Correction' button\n- Overtime must be pre-approved\n\nNeed more help? I can guide you step by step."
  }

  if (lower.includes('meeting') || lower.includes('schedule') || lower.includes('calendar')) {
    return "I can help schedule a meeting! Please provide:\n\n1. **Meeting title** - What's it about?\n2. **Attendees** - Who should be invited?\n3. **Duration** - How long (30min, 1hr, etc.)?\n4. **Preferred time** - Any specific dates/times?\n5. **Type** - In-person or virtual?\n\nOnce you share these details, I'll find available slots and set it up!"
  }

  if (lower.includes('pto') || lower.includes('vacation') || lower.includes('leave') || lower.includes('policy')) {
    return "**PTO Policy Summary:**\n\n- **Accrual:** 1.25 days/month (15 days/year for 0-5 years)\n- **Rollover:** Up to 5 days can roll to next year\n- **Request:** Submit via Workday, 2 weeks notice preferred\n- **Sick Leave:** Separate pool, no limit for genuine illness\n- **Blackout Dates:** Year-end close (Dec 28-Jan 3)\n\n**To Request PTO:**\n1. Workday > Time Off > Request\n2. Select dates and type\n3. Submit for manager approval\n\nNeed the full policy document?"
  }

  if (lower.includes('email') || lower.includes('write')) {
    return "I'd be happy to help draft a professional email!\n\nPlease tell me:\n1. **Who** is this to? (manager, client, colleague)\n2. **Purpose** - What's the main point?\n3. **Tone** - Formal, friendly, urgent?\n4. **Key details** to include\n\nExample: \"Write an email to my manager requesting Friday off\"\n\nI'll draft it and you can review before sending!"
  }

  if (lower.includes('vpn') || lower.includes('connect') || lower.includes('network')) {
    return "**VPN Troubleshooting:**\n\n**Quick Fixes:**\n1. Disconnect and reconnect\n2. Check your internet connection\n3. Restart the VPN client\n4. Try a different server location\n\n**If Still Not Working:**\n- Clear VPN cache: Settings > Clear Data\n- Update VPN software to latest version\n- Check firewall isn't blocking VPN\n\n**Contact IT if:**\n- Error code appears (share the code with me)\n- Account locked message\n- Can connect but no access to resources\n\nWhat specific issue are you experiencing?"
  }

  return "I understand you need help with: \"" + message + "\"\n\nI'm your workplace AI assistant and I can help with:\n\n- **IT Issues** - Password resets, VPN, software\n- **HR Questions** - PTO, policies, benefits\n- **Productivity** - Schedule meetings, draft emails\n- **General Support** - Timesheets, expenses, requests\n\nCould you provide more details about what you need? The more specific you are, the better I can assist!"
}

export default function AgentChat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      content: "Hi! I'm your workplace AI assistant. I can help you with IT issues, HR questions, scheduling, writing emails, and more.\n\nWhat can I help you with today?",
      timestamp: new Date(),
    }
  ])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async (text = input) => {
    if (!text.trim() || isLoading) return

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: text.trim(),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    // Simulate AI thinking time
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 700))

    const aiResponse = {
      id: Date.now() + 1,
      role: 'assistant',
      content: generateResponse(text),
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, aiResponse])
    setIsLoading(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-40px)]">
      {/* Header */}
      <div className="flex items-center gap-3 pb-4 border-b border-gray-800">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
          <Bot size={20} />
        </div>
        <div>
          <h1 className="text-lg font-semibold">Workplace Assistant</h1>
          <p className="text-sm text-gray-400">Always ready to help</p>
        </div>
        <div className="ml-auto flex items-center gap-2 text-green-400 text-sm">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          Online
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-4 space-y-4">
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                msg.role === 'user'
                  ? 'bg-blue-600'
                  : 'bg-gradient-to-br from-blue-500 to-purple-600'
              }`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                msg.role === 'user'
                  ? 'bg-blue-600 rounded-tr-sm'
                  : 'bg-gray-800 rounded-tl-sm'
              }`}>
                <p className="whitespace-pre-wrap text-sm leading-relaxed">{msg.content}</p>
                <p className="text-xs text-gray-400 mt-2">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Bot size={16} />
            </div>
            <div className="bg-gray-800 rounded-2xl rounded-tl-sm px-4 py-3">
              <Loader2 size={18} className="animate-spin text-blue-400" />
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      {messages.length <= 2 && (
        <div className="pb-3">
          <p className="text-sm text-gray-400 mb-2 flex items-center gap-1">
            <Sparkles size={14} /> Quick prompts
          </p>
          <div className="flex flex-wrap gap-2">
            {QUICK_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                onClick={() => sendMessage(prompt)}
                className="text-sm px-3 py-1.5 rounded-full bg-gray-800 hover:bg-gray-700 border border-gray-700 transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="flex gap-3 pt-3 border-t border-gray-800">
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask me anything..."
          className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 transition-colors"
          disabled={isLoading}
        />
        <button
          onClick={() => sendMessage()}
          disabled={!input.trim() || isLoading}
          className="px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl transition-colors"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  )
}
