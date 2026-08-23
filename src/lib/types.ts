export interface Service {
  id: number
  slug: string
  title: string
  tagline: string
  description: string
  icon: string
  features: string[]
  order: number
}

export interface Project {
  id: number
  slug: string
  title: string
  category: string
  summary: string
  description: string
  image: string
  gradient: string
  tags: string[]
  year: number
  client: string
  featured: boolean
}

export interface Testimonial {
  id: number
  quote: string
  author: string
  role: string
  company: string
  initials: string
}

export interface Plan {
  id: number
  name: string
  priceLabel: string
  period: string
  tagline: string
  features: string[]
  highlighted: boolean
  order: number
}
