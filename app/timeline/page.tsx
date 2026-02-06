'use client'

import { useEffect, useState } from 'react'
import TimelineItem from '@/components/TimelineItem'

interface TimelineEvent {
  id: string
  year: number
  title: string
  description: string
  media_url: string
}

export default function Timeline() {
  const [events, setEvents] = useState<TimelineEvent[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/timeline')
      .then(res => res.json())
      .then(data => {
        setEvents(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to fetch timeline:', err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-reggae-gold text-center mb-4">
          Timeline
        </h1>
        <p className="text-center text-gray-400 mb-12">
          Key moments in Bob Marley's life and career
        </p>

        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading timeline...</div>
        ) : (
          <div className="relative">
            {events.map((event, index) => (
              <TimelineItem
                key={event.id}
                event={event}
                isLast={index === events.length - 1}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
