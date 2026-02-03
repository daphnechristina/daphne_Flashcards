export type JLPTLevel = 'N5' | 'N4' | 'N3' | 'N2' | 'N1'

export interface Deck {
  id: string
  title: string
  image?: string
}

export interface Lesson {
  id: string
  number: number
}

export interface Module {
  id: string
  title: string
  description?: string
}

export interface Flashcard {
  id: string
  front: string
  back: string
}
