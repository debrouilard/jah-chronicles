import { NextResponse } from 'next/server'
import quotesData from '@/data/quotes.json'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const theme = searchParams.get('theme')

    let quotes = [...quotesData]

    if (theme) {
      quotes = quotes.filter(q => q.theme.toLowerCase() === theme.toLowerCase())
    }

    return NextResponse.json(quotes)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch quotes' }, { status: 500 })
  }
}
