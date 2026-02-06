import { NextResponse } from 'next/server'
import albumsData from '@/data/albums.json'
import songsData from '@/data/songs.json'

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const album = albumsData.find(a => a.id === params.id)
    
    if (!album) {
      return NextResponse.json({ error: 'Album not found' }, { status: 404 })
    }

    // Get songs for this album, sorted by track_number ASC
    const songs = songsData
      .filter(s => s.album_id === params.id)
      .sort((a, b) => a.track_number - b.track_number)

    return NextResponse.json({
      ...album,
      songs
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch album' }, { status: 500 })
  }
}
