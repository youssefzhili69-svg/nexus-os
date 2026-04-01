'use client'
import { useState } from 'react'
import Link from 'next/link'

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      text: 'Bonjour ! Je suis ton assistant Nexus OS. Comment puis-je t\'aider ?'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const sendMessage = async () => {
    if (input.trim() === '') return

    const userMsg = { id: Date.now(), role: 'user', text: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    setTimeout(() => {
      const responses = [
        'Je comprends ta demande ! Cette fonctionnalité sera bientôt connectée à l\'IA.',
        'Bonne question ! L\'assistant IA complet sera disponible après la connexion à Hugging Face.',
        'Je prends note. La version cloud de Nexus OS traitera ça automatiquement.',
        'Super ! Avec LangChain et Llama 3, je pourrai gérer ça directement dans ta base de données.'
      ]
      const random = responses[Math.floor(Math.random() * responses.length)]
      setMessages(prev => [...prev, {
        id: Date.now(),
        role: 'assistant',
        text: random
      }])
      setLoading(false)
    }, 1000)
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col p-8">
      <div className="max-w-2xl mx-auto w-full flex flex-col flex-1">

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-gray-400 hover:text-white transition-colors">
            ← Retour
          </Link>
          <h1 className="text-3xl font-bold">🤖 Assistant IA</h1>
          <span className="text-xs bg-blue-500/20 text-blue-400 border border-blue-400/30 px-3 py-1 rounded-full">
            Beta
          </span>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-4 mb-6">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-md px-5 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-900 border border-gray-800 text-gray-200'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-gray-900 border border-gray-800 px-5 py-3 rounded-2xl text-gray-400 text-sm">
                En train de réfléchir...
              </div>
            </div>
          )}
        </div>

        {/* Input */}
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Écris un message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            className="flex-1 bg-gray-900 border border-gray-800 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
          <button
            onClick={sendMessage}
            className="bg-blue-600 hover:bg-blue-700 rounded-2xl px-6 font-semibold transition-colors"
          >
            Envoyer
          </button>
        </div>

      </div>
    </main>
  )
}