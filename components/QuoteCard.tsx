'use client'

interface QuoteCardProps {
  quote: {
    id: string
    quote: string
    theme: string
  }
}

export default function QuoteCard({ quote }: QuoteCardProps) {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: 'Bob Marley Quote',
        text: quote.quote,
      })
    } else {
      navigator.clipboard.writeText(quote.quote)
      alert('Quote copied to clipboard!')
    }
  }

  const themeColors: Record<string, string> = {
    Freedom: 'border-reggae-green',
    Love: 'border-reggae-red',
    Spirituality: 'border-reggae-gold',
    Resistance: 'border-reggae-warm',
    Music: 'border-reggae-yellow',
  }

  return (
    <div className={`bg-gray-800/50 rounded-lg p-6 border-l-4 ${themeColors[quote.theme] || 'border-reggae-gold'} hover:bg-gray-800/70 transition-all`}>
      <blockquote className="text-lg text-gray-200 italic mb-4">
        "{quote.quote}"
      </blockquote>
      <div className="flex items-center justify-between">
        <span className="px-3 py-1 bg-reggae-gold/20 text-reggae-gold rounded-full text-sm">
          {quote.theme}
        </span>
        <button
          onClick={handleShare}
          className="text-reggae-gold hover:text-reggae-yellow transition-colors"
          aria-label="Share quote"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </button>
      </div>
    </div>
  )
}
