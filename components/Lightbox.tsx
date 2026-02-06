'use client'

import Image from 'next/image'
import { useEffect } from 'react'

interface LightboxProps {
  item: {
    id: string
    media_url: string
    caption: string
    category: string
  } | null
  onClose: () => void
}

export default function Lightbox({ item, onClose }: LightboxProps) {
  useEffect(() => {
    if (item) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [item])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-reggae-gold transition-colors z-10"
        aria-label="Close lightbox"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
      <div
        className="relative max-w-4xl max-h-[90vh] w-full"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-auto max-h-[80vh]">
          <Image
            src={item.media_url}
            alt={item.caption}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          />
        </div>
        <div className="bg-gray-900/90 p-4 text-center">
          <p className="text-white font-medium text-lg">{item.caption}</p>
          <p className="text-reggae-gold text-sm mt-1">{item.category}</p>
        </div>
      </div>
    </div>
  )
}
