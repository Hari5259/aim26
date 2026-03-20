import { NavLink, Route, Routes } from 'react-router-dom'
import LandingPage from './pages/LandingPage.jsx'
import AgentBuilder from './pages/AgentBuilder.jsx'
import Dashboard from './pages/Dashboard.jsx'
import KnowledgeBase from './pages/KnowledgeBase.jsx'
import AgentChat from './pages/AgentChat.jsx'
import HistoryPage from './pages/HistoryPage.jsx'

function Shell({ children }) {
  const links = [
    ['/', 'Home'],
    ['/builder', 'Builder'],
    ['/dashboard', 'Dashboard'],
    ['/knowledge', 'Knowledge'],
    ['/chat', 'Chat'],
    ['/history', 'History'],
  ]
  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#0f0f12', color: '#e8e8ee' }}>
      <aside style={{ width: 220, borderRight: '1px solid #272733', padding: 16 }}>
        <h2 style={{ margin: '0 0 16px', color: '#8fd3ff' }}>AgentForge</h2>
        <div style={{ display: 'grid', gap: 8 }}>
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              style={({ isActive }) => ({
                textDecoration: 'none',
                color: isActive ? '#fff' : '#a6a6b3',
                background: isActive ? '#1e2d43' : 'transparent',
                border: '1px solid #303040',
                borderRadius: 8,
                padding: '8px 10px',
              })}
            >
              {label}
            </NavLink>
          ))}
        </div>
      </aside>
      <main style={{ flex: 1, padding: 20 }}>{children}</main>
    </div>
  )
}

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/builder" element={<AgentBuilder />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/knowledge" element={<KnowledgeBase />} />
        <Route path="/chat" element={<AgentChat />} />
        <Route path="/history" element={<HistoryPage />} />
      </Routes>
    </Shell>
  )
}
