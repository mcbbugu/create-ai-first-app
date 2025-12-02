'use client'

import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { Book, Code2, Layers, FileCode, Terminal } from 'lucide-react'

export function GuideViewer() {
  const [markdown, setMarkdown] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/AI-FIRST-CODING-GUIDE.md')
      .then(res => res.text())
      .then(text => {
        setMarkdown(text)
        setLoading(false)
      })
      .catch(() => {
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '400px',
        color: '#666'
      }}>
        <Terminal style={{ marginRight: '0.5rem', animation: 'pulse 1.5s infinite' }} />
        Loading documentation...
      </div>
    )
  }

  return (
    <div style={{
      background: '#0a0a0a',
      color: '#e0e0e0',
      padding: '2rem',
      borderRadius: '12px',
      border: '1px solid #333',
      boxShadow: '0 4px 20px rgba(0, 255, 0, 0.1)'
    }}>
      <div style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
        padding: '1.5rem',
        borderRadius: '8px',
        border: '1px solid #00ff00',
        marginBottom: '2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem'
      }}>
        <Book size={32} color="#00ff00" />
        <div>
          <h2 style={{
            margin: 0,
            fontSize: '1.5rem',
            color: '#00ff00',
            fontFamily: 'monospace',
            fontWeight: 'bold'
          }}>
            AI-FIRST CODING GUIDE
          </h2>
          <p style={{
            margin: '0.25rem 0 0 0',
            fontSize: '0.875rem',
            color: '#888',
            fontFamily: 'monospace'
          }}>
            优化 AI 协作的代码组织范式
          </p>
        </div>
      </div>

      <div className="markdown-content" style={{
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        <ReactMarkdown
          components={{
            h1: ({node, ...props}) => (
              <h1 style={{
                color: '#00ff00',
                fontSize: '2rem',
                marginTop: '2rem',
                marginBottom: '1rem',
                fontFamily: 'monospace',
                borderBottom: '2px solid #00ff00',
                paddingBottom: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }} {...props}>
                <Code2 size={28} />
                {props.children}
              </h1>
            ),
            h2: ({node, ...props}) => (
              <h2 style={{
                color: '#00d9ff',
                fontSize: '1.5rem',
                marginTop: '2rem',
                marginBottom: '1rem',
                fontFamily: 'monospace',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }} {...props}>
                <Layers size={22} />
                {props.children}
              </h2>
            ),
            h3: ({node, ...props}) => (
              <h3 style={{
                color: '#ffd700',
                fontSize: '1.25rem',
                marginTop: '1.5rem',
                marginBottom: '0.75rem',
                fontFamily: 'monospace',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }} {...props}>
                <FileCode size={18} />
                {props.children}
              </h3>
            ),
            p: ({node, ...props}) => (
              <p style={{
                lineHeight: '1.8',
                marginBottom: '1rem',
                color: '#d0d0d0'
              }} {...props} />
            ),
            ul: ({node, ...props}) => (
              <ul style={{
                marginLeft: '1.5rem',
                marginBottom: '1rem',
                color: '#d0d0d0'
              }} {...props} />
            ),
            ol: ({node, ...props}) => (
              <ol style={{
                marginLeft: '1.5rem',
                marginBottom: '1rem',
                color: '#d0d0d0'
              }} {...props} />
            ),
            li: ({node, ...props}) => (
              <li style={{
                marginBottom: '0.5rem',
                lineHeight: '1.6'
              }} {...props} />
            ),
            code: ({node, inline, ...props}: any) => {
              if (inline) {
                return (
                  <code style={{
                    background: '#1a1a1a',
                    color: '#00ff00',
                    padding: '0.2rem 0.4rem',
                    borderRadius: '3px',
                    fontFamily: 'monospace',
                    fontSize: '0.9em',
                    border: '1px solid #333'
                  }} {...props} />
                )
              }
              return (
                <code style={{
                  display: 'block',
                  background: '#000',
                  color: '#00ff00',
                  padding: '1rem',
                  borderRadius: '6px',
                  fontFamily: 'monospace',
                  fontSize: '0.875rem',
                  overflowX: 'auto',
                  border: '1px solid #333',
                  marginBottom: '1rem',
                  lineHeight: '1.5'
                }} {...props} />
              )
            },
            pre: ({node, ...props}) => (
              <pre style={{
                background: '#000',
                padding: '1rem',
                borderRadius: '6px',
                overflowX: 'auto',
                marginBottom: '1rem',
                border: '1px solid #00ff00'
              }} {...props} />
            ),
            blockquote: ({node, ...props}) => (
              <blockquote style={{
                borderLeft: '4px solid #00ff00',
                paddingLeft: '1rem',
                marginLeft: 0,
                marginBottom: '1rem',
                color: '#888',
                fontStyle: 'italic'
              }} {...props} />
            ),
            strong: ({node, ...props}) => (
              <strong style={{
                color: '#00d9ff',
                fontWeight: 'bold'
              }} {...props} />
            ),
            a: ({node, ...props}) => (
              <a style={{
                color: '#00ff00',
                textDecoration: 'none',
                borderBottom: '1px solid #00ff00'
              }} {...props} />
            ),
            hr: ({node, ...props}) => (
              <hr style={{
                border: 'none',
                borderTop: '1px solid #333',
                margin: '2rem 0'
              }} {...props} />
            )
          }}
        >
          {markdown}
        </ReactMarkdown>
      </div>
    </div>
  )
}
