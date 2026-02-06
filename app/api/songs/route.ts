import { NextResponse } from 'next/server'
import songsData from '@/data/songs.json'

export async function GET() {
  try {
    // Sort songs by track_number ASC
    const sortedSongs = [...songsData].sort((a, b) => a.track_number - b.track_number)
    return NextResponse.json(sortedSongs)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch songs' }, { status: 500 })
  }
}
