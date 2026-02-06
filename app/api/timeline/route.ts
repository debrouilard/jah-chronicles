import { NextResponse } from 'next/server'
import timelineData from '@/data/timeline.json'

export async function GET() {
  try {
    // Sort timeline by year ASC
    const sortedTimeline = [...timelineData].sort((a, b) => a.year - b.year)
    return NextResponse.json(sortedTimeline)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch timeline' }, { status: 500 })
  }
}
