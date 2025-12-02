import { GuideViewer } from '@/guide'

export default function HomePage() {
  return (
    <main className="container">
      <header style={{
        textAlign: 'center',
        marginBottom: '2rem',
        padding: '2rem',
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)',
        borderRadius: '12px',
        border: '1px solid #333'
      }}>
        <h1 style={{
          fontSize: '3rem',
          margin: '0 0 0.5rem 0',
          background: 'linear-gradient(135deg, #00ff00 0%, #00d9ff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          fontFamily: 'monospace',
          fontWeight: 'bold'
        }}>
          AI-FIRST APP
        </h1>
        <p style={{
          color: '#888',
          fontFamily: 'monospace',
          fontSize: '1rem'
        }}>
          为 AI 协作优化的代码组织范式
        </p>
      </header>

      <GuideViewer />

      <footer className="footer" style={{ marginTop: '3rem' }}>
        <p style={{ fontFamily: 'monospace', color: '#666' }}>
          Built with AI-First Architecture
        </p>
      </footer>
    </main>
  )
}

