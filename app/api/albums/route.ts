import { NextResponse } from 'next/server'
import albumsData from '@/data/albums.json'

export async function GET() {
  try {
    // Sort albums by release_year ASC
    const sortedAlbums = [...albumsData].sort((a, b) => a.release_year - b.release_year)
    return NextResponse.json(sortedAlbums)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch albums' }, { status: 500 })
  }
}
