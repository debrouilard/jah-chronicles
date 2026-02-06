'use client'

import { useEffect, useState } from 'react'
import QuoteCard from '@/components/QuoteCard'

interface Quote {
  id: string
  quote: string
  theme: string
}

export default function Quotes() {
  const [quotes, setQuotes] = useState<Quote[]>([])
  const [filteredQuotes, setFilteredQuotes] = useState<Quote[]>([])
  const [selectedTheme, setSelectedTheme] = useState<string>('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/quotes')
      .then(res => res.json())
      .then(data => {
        setQuotes(data)
        setFilteredQuotes(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to fetch quotes:', err)
        setLoading(false)
      })
  }, [])

  const themes = ['all', ...Array.from(new Set(quotes.map(q => q.theme)))]

  const handleThemeFilter = (theme: string) => {
    setSelectedTheme(theme)
    if (theme === 'all') {
      setFilteredQuotes(quotes)
    } else {
      setFilteredQuotes(quotes.filter(q => q.theme === theme))
    }
  }

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-reggae-gold text-center mb-4">
          Quotes
        </h1>
        <p className="text-center text-gray-400 mb-12">
          Powerful words from Bob Marley on freedom, love, spirituality, and resistance
        </p>

        {/* Theme Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {themes.map((theme) => (
            <button
              key={theme}
              onClick={() => handleThemeFilter(theme)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedTheme === theme
                  ? 'bg-reggae-gold text-black font-bold'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800/70 border border-reggae-gold/20'
              }`}
            >
              {theme.charAt(0).toUpperCase() + theme.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading quotes...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredQuotes.map((quote) => (
              <QuoteCard key={quote.id} quote={quote} />
            ))}
          </div>
        )}

        {filteredQuotes.length === 0 && !loading && (
          <div className="text-center py-20 text-gray-400">
            No quotes found in this category.
          </div>
        )}
      </div>
    </div>
  )
}
