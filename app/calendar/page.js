'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase } from '../../lib/supabase'

export default function Calendar() {
  const [events, setEvents] = useState([])
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [category, setCategory] = useState('personnel')
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchEvents() }, [])

  const fetchEvents = async () => {
    const { data } = await supabase
      .from('events')
      .select('*')
      .order('date', { ascending: true })
    setEvents(data || [])
    setLoading(false)
  }

  const addEvent = async () => {
    if (title.trim() === '' || date === '') return
    const { data } = await supabase
      .from('events')
      .insert([{ title, date, time, category }])
      .select()
    setEvents([...events, ...(data || [])])
    setTitle('')
    setDate('')
    setTime('')
  }

  const deleteEvent = async (id) => {
    await supabase.from('events').delete().eq('id', id)
    setEvents(events.filter(e => e.id !== id))
  }

  const categoryColor = (c) => {
    if (c === 'travail') return 'text-blue-400 bg-blue-400/10 border-blue-400/30'
    if (c === 'sante') return 'text-green-400 bg-green-400/10 border-green-400/30'
    return 'text-purple-400 bg-purple-400/10 border-purple-400/30'
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-2xl mx-auto">

        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-gray-400 hover:text-white transition-colors">← Retour</Link>
          <h1 className="text-3xl font-bold">📅 Calendrier</h1>
          <span className="text-xs bg-green-500/20 text-green-400 border border-green-400/30 px-3 py-1 rounded-full">☁️ Cloud</span>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Nouvel événement</h2>
          <input
            type="text"
            placeholder="Titre de l'événement..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 mb-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
          <div className="flex gap-3 mb-3">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            />
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            >
              <option value="personnel">Personnel</option>
              <option value="travail">Travail</option>
              <option value="sante">Santé</option>
            </select>
            <button
              onClick={addEvent}
              className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-xl py-3 font-semibold transition-colors"
            >
              Ajouter
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {loading && <p className="text-center text-gray-500 py-12">Chargement...</p>}
          {!loading && events.length === 0 && (
            <p className="text-center text-gray-500 py-12">Aucun événement pour l'instant.</p>
          )}
          {events.map(event => (
            <div key={event.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-4 flex items-center gap-4">
              <div className="text-center bg-gray-800 rounded-xl p-3 min-w-16">
                <p className="text-xs text-gray-400">
                  {new Date(event.date).toLocaleDateString('fr-FR', { month: 'short' })}
                </p>
                <p className="text-xl font-bold">{new Date(event.date).getDate()}</p>
              </div>
              <div className="flex-1">
                <p className="text-lg font-semibold">{event.title}</p>
                {event.time && <p className="text-gray-400 text-sm">🕐 {event.time}</p>}
              </div>
              <span className={`text-xs px-3 py-1 rounded-full border ${categoryColor(event.category)}`}>
                {event.category}
              </span>
              <button onClick={() => deleteEvent(event.id)} className="text-gray-500 hover:text-red-400 transition-colors text-xl">✕</button>
            </div>
          ))}
        </div>

      </div>
    </main>
  )
}