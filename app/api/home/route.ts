import { NextResponse } from 'next/server'
import quotesData from '@/data/quotes.json'

export async function GET() {
  try {
    // Get a random featured quote
    const randomQuote = quotesData[Math.floor(Math.random() * quotesData.length)]
    
    return NextResponse.json({
      hero_image_url: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=1200",
      featured_quote: randomQuote
    })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch home data' }, { status: 500 })
  }
}
