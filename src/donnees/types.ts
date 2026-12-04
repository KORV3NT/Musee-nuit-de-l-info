export type Statut = 'reel' | 'imagine'

export interface Salle {
  id: string
  nom: string
  accroche: string
  description: string
  etage: string
}

export interface Image {
  src: string
  alt: string
}

export interface Oeuvre {
  id: string
  titre: string
  annee: number
  salle: string
  statut: Statut
  inventaire: string
  auteurs: string
  resume: string
  texte: string
  pourquoi: string
  anecdote?: string
  image?: Image
}

export interface Musee {
  salles: Salle[]
  oeuvres: Oeuvre[]
}
