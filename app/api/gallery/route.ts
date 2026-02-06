import { NextResponse } from 'next/server'
import galleryData from '@/data/gallery.json'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')

    let gallery = [...galleryData]

    if (category) {
      gallery = gallery.filter(g => g.category.toLowerCase() === category.toLowerCase())
    }

    return NextResponse.json(gallery)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch gallery' }, { status: 500 })
  }
}
