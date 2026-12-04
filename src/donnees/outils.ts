import { MUSEE } from './musee'
import type { Oeuvre, Salle } from './types'

/** L'année où nous sommes : au-delà, les pièces sont des souvenirs du futur. */
export const ANNEE_PRESENT = 2026

export const salles = MUSEE.salles
export const oeuvres = MUSEE.oeuvres

export function salleParId(id: string | undefined): Salle | undefined {
  return salles.find((s) => s.id === id)
}

export function oeuvreParId(id: string | undefined): Oeuvre | undefined {
  return oeuvres.find((o) => o.id === id)
}

export function parAnnee(a: Oeuvre, b: Oeuvre): number {
  return a.annee - b.annee || a.inventaire.localeCompare(b.inventaire)
}

export function oeuvresDeLaSalle(idSalle: string): Oeuvre[] {
  return oeuvres.filter((o) => o.salle === idSalle).sort(parAnnee)
}

/** Minuscules sans accents, pour une recherche tolérante (« generation » trouve « génération »). */
export function normaliser(t: string): string {
  return t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
}

export function pluriel(n: number, singulier: string, plurielMot: string): string {
  return `${n} ${n > 1 ? plurielMot : singulier}`
}

/** Lecture et écriture tolérantes du stockage local (navigation privée, stockage plein…). */
export function lire(cle: string): string | null {
  try {
    return localStorage.getItem('musee2046-' + cle)
  } catch {
    return null
  }
}

export function ecrire(cle: string, valeur: string): void {
  try {
    localStorage.setItem('musee2046-' + cle, valeur)
  } catch {
    /* stockage indisponible */
  }
}
