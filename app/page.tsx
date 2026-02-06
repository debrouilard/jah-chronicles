'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface HomeData {
  hero_image_url: string
  featured_quote: {
    id: string
    quote: string
    theme: string
  }
}

export default function Home() {
  const [homeData, setHomeData] = useState<HomeData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/home')
      .then(res => res.json())
      .then(data => {
        setHomeData(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to fetch home data:', err)
        setLoading(false)
      })
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          {homeData?.hero_image_url && (
            <Image
              src={homeData.hero_image_url}
              alt="Bob Marley"
              fill
              className="object-cover opacity-40"
              priority
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold text-reggae-gold mb-4 drop-shadow-2xl">
            Bob Marley
          </h1>
          <p className="text-2xl md:text-3xl text-white mb-8 font-light">
            The Voice of Freedom and Unity
          </p>
          <p className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            A legendary musician, Rastafarian icon, and advocate for peace and social justice. 
            Through his music, Bob Marley spread messages of love, unity, and resistance that 
            continue to inspire millions worldwide.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/biography"
              className="px-8 py-4 bg-reggae-gold text-black font-bold rounded-lg hover:bg-reggae-yellow transition-colors"
            >
              Learn His Story
            </Link>
            <Link
              href="/music"
              className="px-8 py-4 border-2 border-reggae-gold text-reggae-gold font-bold rounded-lg hover:bg-reggae-gold/10 transition-colors"
            >
              Explore His Music
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Quote Section */}
      {homeData?.featured_quote && (
        <section className="py-20 px-4 bg-gradient-to-b from-black to-gray-900">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-reggae-gold text-center mb-8">
              Featured Quote
            </h2>
            <div className="bg-gray-800/50 rounded-lg p-8 border-l-4 border-reggae-gold">
              <blockquote className="text-2xl md:text-3xl text-gray-200 italic text-center mb-4">
                "{homeData.featured_quote.quote}"
              </blockquote>
              <p className="text-center text-reggae-gold">— Bob Marley</p>
            </div>
          </div>
        </section>
      )}

      {/* Quick Links Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-reggae-gold text-center mb-12">
            Explore the Legacy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link
              href="/biography"
              className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20 hover:border-reggae-gold/40 transition-all hover:bg-gray-800/70"
            >
              <h3 className="text-xl font-bold text-reggae-gold mb-2">Biography</h3>
              <p className="text-gray-300">Discover the life story of Bob Marley, from Nine Mile to global icon.</p>
            </Link>
            
            <Link
              href="/music"
              className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20 hover:border-reggae-gold/40 transition-all hover:bg-gray-800/70"
            >
              <h3 className="text-xl font-bold text-reggae-gold mb-2">Music</h3>
              <p className="text-gray-300">Explore his complete discography, album by album, in chronological order.</p>
            </Link>
            
            <Link
              href="/timeline"
              className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20 hover:border-reggae-gold/40 transition-all hover:bg-gray-800/70"
            >
              <h3 className="text-xl font-bold text-reggae-gold mb-2">Timeline</h3>
              <p className="text-gray-300">Follow the key moments in Bob Marley's life and career.</p>
            </Link>
            
            <Link
              href="/legacy"
              className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20 hover:border-reggae-gold/40 transition-all hover:bg-gray-800/70"
            >
              <h3 className="text-xl font-bold text-reggae-gold mb-2">Legacy</h3>
              <p className="text-gray-300">Learn about his lasting impact on music, culture, and social justice.</p>
            </Link>
            
            <Link
              href="/gallery"
              className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20 hover:border-reggae-gold/40 transition-all hover:bg-gray-800/70"
            >
              <h3 className="text-xl font-bold text-reggae-gold mb-2">Gallery</h3>
              <p className="text-gray-300">View photos and moments from throughout his life and career.</p>
            </Link>
            
            <Link
              href="/quotes"
              className="bg-gray-800/50 rounded-lg p-6 border border-reggae-gold/20 hover:border-reggae-gold/40 transition-all hover:bg-gray-800/70"
            >
              <h3 className="text-xl font-bold text-reggae-gold mb-2">Quotes</h3>
              <p className="text-gray-300">Read powerful quotes on freedom, love, spirituality, and resistance.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
