'use client'

import { useEffect, useState } from 'react'
import GalleryItem from '@/components/GalleryItem'
import Lightbox from '@/components/Lightbox'

interface GalleryItemType {
  id: string
  media_url: string
  caption: string
  category: string
}

export default function Gallery() {
  const [items, setItems] = useState<GalleryItemType[]>([])
  const [selectedItem, setSelectedItem] = useState<GalleryItemType | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/gallery')
      .then(res => res.json())
      .then(data => {
        setItems(data)
        setLoading(false)
      })
      .catch(err => {
        console.error('Failed to fetch gallery:', err)
        setLoading(false)
      })
  }, [])

  const categories = ['all', ...Array.from(new Set(items.map(item => item.category)))]

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter(item => item.category === selectedCategory)

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-reggae-gold text-center mb-4">
          Gallery
        </h1>
        <p className="text-center text-gray-400 mb-12">
          Photos and moments from Bob Marley's life and career
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === category
                  ? 'bg-reggae-gold text-black font-bold'
                  : 'bg-gray-800/50 text-gray-300 hover:bg-gray-800/70 border border-reggae-gold/20'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-gray-400">Loading gallery...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <GalleryItem
                key={item.id}
                item={item}
                onOpen={setSelectedItem}
              />
            ))}
          </div>
        )}

        {filteredItems.length === 0 && !loading && (
          <div className="text-center py-20 text-gray-400">
            No items found in this category.
          </div>
        )}
      </div>

      <Lightbox item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  )
}
