import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center">
      
      <div className="text-center mb-12">
        <h1 className="text-6xl font-bold text-white mb-4">
          Nexus <span className="text-blue-500">OS</span>
        </h1>
        <p className="text-gray-400 text-xl">
          Ton assistant personnel intelligent
        </p>
      </div>

      <div className="grid grid-cols-2 gap-6 max-w-2xl w-full px-6">
        
        <Link href="/tasks">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500 transition-all cursor-pointer">
            <div className="text-3xl mb-3">📋</div>
            <h2 className="text-xl font-semibold mb-1">Tâches</h2>
            <p className="text-gray-400 text-sm">Gérer tes tâches et priorités</p>
          </div>
        </Link>

        <Link href="/finance">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500 transition-all cursor-pointer">
            <div className="text-3xl mb-3">💰</div>
            <h2 className="text-xl font-semibold mb-1">Finances</h2>
            <p className="text-gray-400 text-sm">Suivre tes dépenses et revenus</p>
          </div>
        </Link>

        <Link href="/calendar">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500 transition-all cursor-pointer">
            <div className="text-3xl mb-3">📅</div>
            <h2 className="text-xl font-semibold mb-1">Calendrier</h2>
            <p className="text-gray-400 text-sm">Organiser tes événements</p>
          </div>
        </Link>

        <Link href="/chat">
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-blue-500 transition-all cursor-pointer">
            <div className="text-3xl mb-3">🤖</div>
            <h2 className="text-xl font-semibold mb-1">Assistant IA</h2>
            <p className="text-gray-400 text-sm">Chat avec ton assistant</p>
          </div>
        </Link>

      </div>
    </main>
  )
}