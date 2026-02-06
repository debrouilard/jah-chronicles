export interface Album {
  id: string
  title: string
  release_year: number
  description: string
  cover_image_url: string
  is_posthumous: boolean
  songs?: Song[]
}

export interface Song {
  id: string
  album_id: string
  title: string
  track_number: number
  embed_url: string
}

export interface TimelineEvent {
  id: string
  year: number
  title: string
  description: string
  media_url: string
}

export interface Quote {
  id: string
  quote: string
  theme: string
}

export interface GalleryItem {
  id: string
  media_url: string
  caption: string
  category: string
}

export interface HomeData {
  hero_image_url: string
  featured_quote: Quote
}
