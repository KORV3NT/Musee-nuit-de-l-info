/*
 * Classement du Dédale : partagé via le serveur du musée (node serveur.js) s'il répond,
 * sinon enregistré dans ce navigateur (localStorage).
 */
import type { Mode } from './regles'

export interface Score {
  pseudo: string
  mode: Mode
  score: number
  portes: number
  actions: number
  temps: number
  sorti: boolean
  date: string
}

export type Source = 'serveur' | 'local'

const API = '/api/scores'
const CLE = 'musee2046-dedale'

function lireLocal(): Score[] {
  try {
    const l = JSON.parse(localStorage.getItem(CLE) ?? '[]')
    return Array.isArray(l) ? l : []
  } catch {
    return []
  }
}

function ecrireLocal(l: Score[]) {
  try {
    localStorage.setItem(CLE, JSON.stringify(l.slice(-500)))
  } catch {
    /* stockage indisponible */
  }
}

export function trier(l: Score[], mode: Mode): Score[] {
  return l
    .filter((e) => e.mode === mode)
    .sort((a, b) => b.score - a.score || a.actions - b.actions)
    .slice(0, 10)
}

const surHttp = () => location.protocol.startsWith('http')

export async function lireClassement(mode: Mode): Promise<{ scores: Score[]; source: Source }> {
  if (surHttp()) {
    try {
      const r = await fetch(`${API}?mode=${encodeURIComponent(mode)}`, { headers: { Accept: 'application/json' } })
      if (r.ok && r.headers.get('content-type')?.includes('application/json')) {
        const l = await r.json()
        if (Array.isArray(l)) return { scores: l, source: 'serveur' }
      }
    } catch {
      /* pas de serveur : repli sur le navigateur */
    }
  }
  return { scores: trier(lireLocal(), mode), source: 'local' }
}

export async function ajouterScore(s: Score): Promise<void> {
  // Toujours une copie locale, au cas où le serveur disparaîtrait.
  ecrireLocal([...lireLocal(), s])
  if (!surHttp()) return
  try {
    await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(s) })
  } catch {
    /* pas de serveur */
  }
}
