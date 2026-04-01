'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { supabase } from '../../lib/supabase'

export default function Finance() {
  const [transactions, setTransactions] = useState([])
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('depense')
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchTransactions() }, [])

  const fetchTransactions = async () => {
    const { data } = await supabase
      .from('transactions')
      .select('*')
      .order('created_at', { ascending: false })
    setTransactions(data || [])
    setLoading(false)
  }

  const addTransaction = async () => {
    if (title.trim() === '' || amount === '') return
    const { data } = await supabase
      .from('transactions')
      .insert([{ title, amount: parseFloat(amount), type }])
      .select()
    setTransactions([...(data || []), ...transactions])
    setTitle('')
    setAmount('')
  }

  const deleteTransaction = async (id) => {
    await supabase.from('transactions').delete().eq('id', id)
    setTransactions(transactions.filter(t => t.id !== id))
  }

  const totalRevenus = transactions.filter(t => t.type === 'revenu').reduce((s, t) => s + Number(t.amount), 0)
  const totalDepenses = transactions.filter(t => t.type === 'depense').reduce((s, t) => s + Number(t.amount), 0)
  const solde = totalRevenus - totalDepenses

  return (
    <main className="min-h-screen bg-gray-950 text-white p-8">
      <div className="max-w-2xl mx-auto">

        <div className="flex items-center gap-4 mb-8">
          <Link href="/" className="text-gray-400 hover:text-white transition-colors">← Retour</Link>
          <h1 className="text-3xl font-bold">💰 Finances</h1>
          <span className="text-xs bg-green-500/20 text-green-400 border border-green-400/30 px-3 py-1 rounded-full">☁️ Cloud</span>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 text-center">
            <p className="text-gray-400 text-sm mb-1">Revenus</p>
            <p className="text-green-400 text-xl font-bold">+{totalRevenus.toFixed(2)} DT</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 text-center">
            <p className="text-gray-400 text-sm mb-1">Dépenses</p>
            <p className="text-red-400 text-xl font-bold">-{totalDepenses.toFixed(2)} DT</p>
          </div>
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-4 text-center">
            <p className="text-gray-400 text-sm mb-1">Solde</p>
            <p className={`text-xl font-bold ${solde >= 0 ? 'text-blue-400' : 'text-red-400'}`}>
              {solde.toFixed(2)} DT
            </p>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">Nouvelle transaction</h2>
          <input
            type="text"
            placeholder="Description..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 mb-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
          <div className="flex gap-3">
            <input
              type="number"
              placeholder="Montant (DT)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="flex-1 bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500"
            >
              <option value="depense">Dépense</option>
              <option value="revenu">Revenu</option>
            </select>
            <button
              onClick={addTransaction}
              className="bg-blue-600 hover:bg-blue-700 rounded-xl px-6 py-3 font-semibold transition-colors"
            >
              Ajouter
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {loading && <p className="text-center text-gray-500 py-12">Chargement...</p>}
          {!loading && transactions.length === 0 && (
            <p className="text-center text-gray-500 py-12">Aucune transaction pour l'instant.</p>
          )}
          {transactions.map(t => (
            <div key={t.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-4 flex items-center gap-4">
              <span className="text-2xl">{t.type === 'revenu' ? '📈' : '📉'}</span>
              <span className="flex-1 text-lg">{t.title}</span>
              <span className={`font-bold text-lg ${t.type === 'revenu' ? 'text-green-400' : 'text-red-400'}`}>
                {t.type === 'revenu' ? '+' : '-'}{Number(t.amount).toFixed(2)} DT
              </span>
              <button onClick={() => deleteTransaction(t.id)} className="text-gray-500 hover:text-red-400 transition-colors text-xl">✕</button>
            </div>
          ))}
        </div>

      </div>
    </main>
  )
}