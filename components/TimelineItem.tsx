'use client'

import Image from 'next/image'

interface TimelineItemProps {
  event: {
    id: string
    year: number
    title: string
    description: string
    media_url: string
  }
  isLast?: boolean
}

export default function TimelineItem({ event, isLast }: TimelineItemProps) {
  return (
    <div className="relative flex items-start space-x-6 pb-12">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-reggae-gold/30" />
      )}
      
      {/* Year badge */}
      <div className="relative z-10 flex-shrink-0 w-12 h-12 bg-reggae-gold rounded-full flex items-center justify-center border-4 border-black">
        <span className="text-black font-bold text-sm">{event.year}</span>
      </div>

      {/* Content */}
      <div className="flex-1 bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20 hover:border-reggae-gold/40 transition-all">
        <h3 className="text-xl font-bold text-reggae-gold mb-2">{event.title}</h3>
        <p className="text-gray-300 mb-4">{event.description}</p>
        <div className="relative w-full h-48 rounded overflow-hidden">
          <Image
            src={event.media_url}
            alt={event.title}
            fill
            className={`object-cover ${event.id === '1' || event.id === '5' ? 'object-top scale-y-[1.67] origin-top' : ''}`}
          />
        </div>
      </div>
    </div>
  )
}
