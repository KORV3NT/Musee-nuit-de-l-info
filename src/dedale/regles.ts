/*
 * Le Dédale des souvenirs — défi Laser Game Evolution « Dédale emagresal of ze night ».
 * Réglages rapides : l'objet REGLES et le tableau EFFETS.
 */
import type { Partie } from './partie'

export const REGLES = {
  colonnes: 13, // cellules du labyrinthe (largeur)
  lignes: 9, // cellules du labyrinthe (hauteur)
  duree: 150, // secondes au chrono
  portes: 20, // nombre de portes
  mursFragiles: 0.12, // part des murs intérieurs destructibles
  charges: 3, // tirs laser au départ
  vision: 3.2, // rayon de vision (en cases)
  visionBrouillard: 1.5, // rayon de vision dans le brouillard
  pointsPorte: 10, // points pour chaque porte franchie
  cycleEffets: 20, // les effets des portes changent toutes les N secondes
  bonusSortie: 100, // points pour être sorti
  pointsParSeconde: 3, // points par seconde restante à la sortie
}

export type IdEffet = 'souvenir' | 'oubli' | 'inverse' | 'teleport' | 'laser' | 'sablier' | 'faille' | 'brouillard' | 'double' | 'miroir' | 'plan'

export interface Effet {
  id: IdEffet
  nom: string
  texte: string
  /** Effet favorable au joueur (son, couleur du journal). */
  bon?: boolean
  /** Durée en secondes pour un effet temporaire. */
  duree?: number
  /** Action immédiate. */
  agir?: (p: Partie) => void
}

/** Les 11 effets cachés derrière les portes. */
export const EFFETS: Effet[] = [
  { id: 'souvenir', nom: 'Souvenir retrouvé', texte: '+50 points', bon: true, agir: (p) => p.points(50) },
  { id: 'oubli', nom: 'Souvenir effacé', texte: '−40 points', agir: (p) => p.points(-40) },
  { id: 'inverse', nom: 'Commandes inversées', texte: 'pendant 8 s', duree: 8 },
  { id: 'teleport', nom: 'Téléportation', texte: 'vous voilà ailleurs…', agir: (p) => p.teleporter() },
  { id: 'laser', nom: 'Recharge laser', texte: '+2 tirs', bon: true, agir: (p) => (p.etat.charges += 2) },
  { id: 'sablier', nom: 'Sablier', texte: '+10 secondes', bon: true, agir: (p) => (p.etat.temps += 10) },
  { id: 'faille', nom: 'Faille temporelle', texte: '−10 secondes', agir: (p) => (p.etat.temps = Math.max(1, p.etat.temps - 10)) },
  { id: 'brouillard', nom: 'Brouillard', texte: 'vision réduite 10 s', duree: 10 },
  { id: 'double', nom: 'Points doublés', texte: 'pendant 15 s', bon: true, duree: 15 },
  { id: 'miroir', nom: 'Points inversés', texte: "gains et pertes s'échangent 10 s", duree: 10 },
  { id: 'plan', nom: 'Plan du musée', texte: 'tout le dédale visible 4 s', bon: true, duree: 4 },
]

export const NOMS_EFFETS = Object.fromEntries(EFFETS.map((e) => [e.id, e.nom])) as Record<IdEffet, string>

/** Contenu d'une case du dédale. */
export const CASE = { VIDE: 0, MUR: 1, FRAGILE: 2, PORTE: 3, SORTIE: 4 } as const
export type Case = (typeof CASE)[keyof typeof CASE]

export type Direction = 'haut' | 'bas' | 'gauche' | 'droite'
export const DIRS: Record<Direction, [number, number]> = { haut: [0, -1], bas: [0, 1], gauche: [-1, 0], droite: [1, 0] }
export const INVERSE: Record<Direction, Direction> = { haut: 'bas', bas: 'haut', gauche: 'droite', droite: 'gauche' }
export const NOMS_DIRECTIONS: Record<Direction, string> = { haut: 'en haut', bas: 'en bas', gauche: 'à gauche', droite: 'à droite' }

export type Mode = 'jour' | 'libre'
