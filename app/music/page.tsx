'use client'

import { useEffect, useState } from 'react'
import AlbumCard from '@/components/AlbumCard'

interface Album {
  id: string
  title: string
  release_year: number
  description: string
  cover_image_url: string
  is_posthumous: boolean
}

export default function Music() {
  const [albums, setAlbums] = useState<Album[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/albums')
      .then(res => res.json())
      .then(data => {
        setAlbums(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to fetch albums:', err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-reggae-gold text-center mb-4">
          Discography
        </h1>
        <p className="text-center text-gray-400 mb-12">
          Explore Bob Marley's complete discography in chronological order
        </p>

        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading albums...</div>
        ) : (
          <div className="space-y-6">
            {albums.map((album) => (
              <AlbumCard key={album.id} album={album} />
            ))}
          </div>
        )}

        <div className="mt-16 bg-gray-800/50 rounded-lg p-8 border border-reggae-gold/20">
          <h2 className="text-2xl font-bold text-reggae-gold mb-4">About the Music</h2>
          <p className="text-gray-300 leading-relaxed mb-4">
            Bob Marley's music transcends boundaries, blending reggae, ska, rocksteady, and 
            elements of soul and funk. His songs carry powerful messages of love, unity, freedom, 
            and resistance, making him one of the most influential musicians of the 20th century.
          </p>
          <p className="text-gray-300 leading-relaxed">
            Each album represents a chapter in his journey, from the early ska sounds of The 
            Wailers to the global anthems that continue to inspire generations. His music remains 
            a testament to the power of art to bring about social change and unite people across 
            cultures and continents.
          </p>
        </div>
      </div>
    </div>
  )
}
