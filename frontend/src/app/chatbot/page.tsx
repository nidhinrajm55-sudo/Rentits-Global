"use client"

import { useState, useRef, useEffect } from 'react'
import { getBotResponse } from '../../lib/chatScript'

type Message = { from: 'user' | 'bot'; text: string }

export default function ChatbotPage() {
  const [messages, setMessages] = useState<Message[]>([
    { from: 'bot', text: "Hi — I'm a demo chatbot. Ask me for resume tips or type 'help' for prompts." }
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const listRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim()) return
    const userMsg: Message = { from: 'user', text: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setSending(true)

    // If we have a token, try talking to the backend (Gemini) via proxy
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null

    if (token) {
      try {
        const res = await fetch('/api/chatbot/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ message: userMsg.text })
        })

        if (res.ok) {
          const data = await res.json()
          const botText = data.message || data.response || 'Sorry, no response from AI.'
          const botMsg: Message = { from: 'bot', text: botText }
          setMessages(prev => [...prev, botMsg])
          setSending(false)
          return
        } else {
          console.error('Backend chat returned non-OK', res.status)
        }
      } catch (err) {
        console.error('Chat backend error:', err)
      }
    }

    // Fallback to canned responses when no token or backend fails
    setTimeout(() => {
      const botText = getBotResponse(userMsg.text)
      const botMsg: Message = { from: 'bot', text: botText }
      setMessages(prev => [...prev, botMsg])
      setSending(false)
    }, 400)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') sendMessage()
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-8">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-lg font-semibold">Resume Assistant — Demo Chatbot</h2>
          <p className="text-sm text-gray-500">This is a local scripted chatbot for demo/testing.</p>
        </div>

        <div className="h-96 overflow-auto p-4 space-y-4" ref={listRef}>
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`${m.from === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-900'} max-w-[80%] px-4 py-2 rounded-lg`}> 
                {m.text}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t flex items-center space-x-3">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Type a message... e.g. 'How can I improve my resume?'"
            className="flex-1 border border-gray-300 rounded-md px-3 py-2"
          />
          <button
            onClick={sendMessage}
            disabled={sending}
            className="bg-blue-600 text-white px-4 py-2 rounded-md disabled:opacity-50"
          >
            {sending ? '...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  )
}
