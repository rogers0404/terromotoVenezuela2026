'use client'

import { useState } from 'react'
import { Search, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface AISearchProps {
  onResults: (results: { name?: string; location?: string; description?: string }) => void
}

export function AISearch({ onResults }: AISearchProps) {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSearch = async () => {
    if (!query.trim()) return
    setLoading(true)
    try {
      const res = await fetch('/api/ai/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      })
      const data = await res.json()
      onResults(data)
    } catch {}
    setLoading(false)
  }

  return (
    <div className="space-y-2">
      <p className="text-xs text-slate-500">🤖 Búsqueda inteligente en lenguaje natural</p>
      <div className="flex gap-2">
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Ej: "Busco a mi madre Carmen López, 65 años, de Cumaná..."'
          className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-500 resize-none h-16 focus:outline-none focus:ring-2 focus:ring-red-500"
          onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSearch()}
        />
        <Button onClick={handleSearch} loading={loading} className="self-end">
          <Search size={16} />
        </Button>
      </div>
    </div>
  )
}
