'use client'

import Image from 'next/image'
import { useState } from 'react'

interface GalleryItemProps {
  item: {
    id: string
    media_url: string
    caption: string
    category: string
  }
  onOpen: (item: { id: string; media_url: string; caption: string; category: string }) => void
}

export default function GalleryItem({ item, onOpen }: GalleryItemProps) {
  return (
    <div
      className="relative group cursor-pointer overflow-hidden rounded-lg border border-reggae-gold/20 hover:border-reggae-gold/40 transition-all"
      onClick={() => onOpen(item)}
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={item.media_url}
          alt={item.caption}
          fill
          className={`object-cover group-hover:scale-110 transition-transform duration-300 ${
            item.media_url === '/birth-nine-mile.png' || item.media_url === '/marriage-rita.png'
              ? 'object-top scale-y-[1.67] origin-top'
              : ''
          }`}
        />
      </div>
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
        <div className="p-4 w-full">
          <p className="text-white font-medium">{item.caption}</p>
          <p className="text-reggae-gold text-sm mt-1">{item.category}</p>
        </div>
      </div>
    </div>
  )
}
