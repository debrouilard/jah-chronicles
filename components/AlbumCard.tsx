'use client'

import { useState } from 'react'
import Image from 'next/image'

interface Song {
  id: string
  title: string
  track_number: number
  embed_url: string
}

interface Album {
  id: string
  title: string
  release_year: number
  description: string
  cover_image_url: string
  is_posthumous: boolean
  songs?: Song[]
}

interface AlbumCardProps {
  album: Album
}

export default function AlbumCard({ album }: AlbumCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [songs, setSongs] = useState<Song[]>(album.songs || [])
  const [loading, setLoading] = useState(false)

  const handleToggle = async () => {
    if (!isExpanded && songs.length === 0) {
      setLoading(true)
      try {
        const response = await fetch(`/api/albums/${album.id}`)
        const data = await response.json()
        setSongs(data.songs || [])
      } catch (error) {
        console.error('Failed to fetch songs:', error)
      } finally {
        setLoading(false)
      }
    }
    setIsExpanded(!isExpanded)
  }

  return (
    <div className="bg-gray-800/50 rounded-lg overflow-hidden border border-reggae-gold/20 hover:border-reggae-gold/40 transition-all">
      <div
        className="p-6 cursor-pointer"
        onClick={handleToggle}
      >
        <div className="flex items-start space-x-4">
          <div className="relative w-24 h-24 flex-shrink-0 rounded overflow-hidden">
            <Image
              src={album.cover_image_url}
              alt={album.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2">
              <h3 className="text-xl font-bold text-reggae-gold">{album.title}</h3>
              {album.is_posthumous && (
                <span className="px-2 py-1 text-xs bg-reggae-red/20 text-reggae-red rounded">
                  Posthumous
                </span>
              )}
            </div>
            <p className="text-reggae-gold/80 text-sm mt-1">{album.release_year}</p>
            <p className="text-gray-300 text-sm mt-2">{album.description}</p>
            <button className="mt-4 text-reggae-gold hover:text-reggae-yellow text-sm font-medium">
              {isExpanded ? 'Hide Tracklist' : 'Show Tracklist'} ↓
            </button>
          </div>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-reggae-gold/20 bg-gray-900/50 p-6">
          {loading ? (
            <div className="text-center py-8 text-gray-400">Loading tracks...</div>
          ) : songs.length > 0 ? (
            <div className="space-y-3">
              <h4 className="text-lg font-semibold text-reggae-gold mb-4">Tracklist</h4>
              <div className="grid gap-3">
                {songs.map((song) => (
                  <div
                    key={song.id}
                    className="flex items-center justify-between p-3 bg-gray-800/50 rounded border border-reggae-gold/10 hover:border-reggae-gold/30 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-reggae-gold/60 text-sm font-mono w-8">
                        {song.track_number.toString().padStart(2, '0')}
                      </span>
                      <span className="text-gray-200">{song.title}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-black/50 rounded border border-reggae-gold/20">
                <p className="text-sm text-gray-400 mb-2">Listen on Spotify:</p>
                <div className="text-center py-8 text-gray-400 text-sm">
                  <p>Search for "{album.title}" on Spotify to listen</p>
                  <a
                    href={`https://open.spotify.com/search/${encodeURIComponent(album.title)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-reggae-gold hover:text-reggae-yellow mt-2 inline-block"
                  >
                    Open Spotify →
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">No tracks available</div>
          )}
        </div>
      )}
    </div>
  )
}
