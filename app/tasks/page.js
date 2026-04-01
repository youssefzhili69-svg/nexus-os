'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase } from '../../lib/supabase'

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  const [newTask, setNewTask] = useState('')
  const [priority, setPriority] = useState('normale')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    const { data } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false })
    setTasks(data || [])
    setLoading(false)
  }

  const addTask = async () => {
    if (newTask.trim() === '') return
    const { data } = await supabase
      .from('tasks')
      .insert([{ title: newTask, priority, done: false }])
      .select()
    setTasks([...(data || []), ...tasks])
    setNewTask('')
  }

  const toggleTask = async (id, done) => {
    await supabase.from('tasks').update({ done: !done }).eq('id', id)
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !done } : t))
  }

  const deleteTask = async (id) => {
    await supabase.from('tasks').delete().eq('id', id)
    setTasks(tasks.filter(t => t.id !== id))
  }

  const priorityColor = (p) => {
    if (p === 'urgente') return 'text-red-400 bg-red-400/10 border-red-400/30'
    if (p === 'haute') return 'text-orange-400 bg-orange-400/10 border-orange-400/30'
    return 'text-blue-400 bg-blue-400/10 border-blue-400/30'
  }

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-2xl mx-auto">

        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-gray-400 hover:text-white transition-colors">
            ← Retour
          </Link>
          <h1 className="text-3xl font-bold">📋 Tâches</h1>
          <span className="text-xs bg-green-500/20 text-green-400 border border-green-400/30 px-3 py-1 rounded-full">
            ☁️ Cloud
          </span>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Nouvelle tâche</h2>
          <input
            type="text"
            placeholder="Titre de la tâche..."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTask()}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 mb-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
          <div className="flex gap-3">
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            >
              <option value="normale">Normale</option>
              <option value="haute">Haute</option>
              <option value="urgente">Urgente</option>
            </select>
            <button
              onClick={addTask}
              className="flex-1 bg-blue-600 hover:bg-blue-700 rounded-xl py-3 font-semibold transition-colors"
            >
              Ajouter
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {loading && (
            <p className="text-center text-gray-500 py-12">Chargement...</p>
          )}
          {!loading && tasks.length === 0 && (
            <p className="text-center text-gray-500 py-12">
              Aucune tâche pour l'instant. Ajoutes-en une !
            </p>
          )}
          {tasks.map(task => (
            <div key={task.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-4 flex items-center gap-4">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(task.id, task.done)}
                className="w-5 h-5 accent-blue-500 cursor-pointer"
              />
              <span className={`flex-1 text-lg ${task.done ? 'line-through text-gray-500' : ''}`}>
                {task.title}
              </span>
              <span className={`text-xs px-3 py-1 rounded-full border ${priorityColor(task.priority)}`}>
                {task.priority}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                className="text-gray-500 hover:text-red-400 transition-colors text-xl"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {tasks.length > 0 && (
          <p className="text-center text-gray-500 mt-6">
            {tasks.filter(t => t.done).length} / {tasks.length} tâches complétées
          </p>
        )}

      </div>
    </main>
  )
}