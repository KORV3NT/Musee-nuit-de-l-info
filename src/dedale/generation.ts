import { oeuvres } from '../donnees/outils'
import type { Oeuvre } from '../donnees/types'
import { CASE, EFFETS, REGLES, type Case } from './regles'

/** Générateur pseudo-aléatoire avec graine : même graine = même dédale. */
export function rng(graine: string): () => number {
  let h = 1779033703 ^ graine.length
  for (let i = 0; i < graine.length; i++) {
    h = Math.imul(h ^ graine.charCodeAt(i), 3432918353)
    h = (h << 13) | (h >>> 19)
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    const t = (h ^= h >>> 16) >>> 0
    return t / 4294967296
  }
}

export interface Porte {
  oeuvre: Oeuvre
  /** Indice de départ dans EFFETS ; l'effet réel dépend aussi du temps et du nombre de passages. */
  base: number
  passages: number
}

export interface Dedale {
  g: Case[][]
  W: number
  H: number
  portes: Record<string, Porte>
}

export const cle = (x: number, y: number) => `${x},${y}`

export function genererDedale(graine: string): Dedale {
  const r = rng(graine)
  const C = REGLES.colonnes
  const L = REGLES.lignes
  const W = C * 2 + 1
  const H = L * 2 + 1
  const g: Case[][] = Array.from({ length: H }, () => Array.from({ length: W }, (): Case => CASE.MUR))

  // Labyrinthe parfait par exploration en profondeur.
  const pile: [number, number][] = [[0, 0]]
  const vu = new Set<string>(['0,0'])
  g[1][1] = CASE.VIDE
  while (pile.length) {
    const [cx, cy] = pile[pile.length - 1]
    const voisins: [number, number, number, number][] = []
    for (const [dx, dy] of [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ]) {
      const nx = cx + dx
      const ny = cy + dy
      if (nx >= 0 && ny >= 0 && nx < C && ny < L && !vu.has(cle(nx, ny))) voisins.push([nx, ny, dx, dy])
    }
    if (!voisins.length) {
      pile.pop()
      continue
    }
    const [nx, ny, dx, dy] = voisins[Math.floor(r() * voisins.length)]
    g[cy * 2 + 1 + dy][cx * 2 + 1 + dx] = CASE.VIDE
    g[ny * 2 + 1][nx * 2 + 1] = CASE.VIDE
    vu.add(cle(nx, ny))
    pile.push([nx, ny])
  }

  // Murs intérieurs fragiles (raccourcis possibles au laser).
  const internes: [number, number][] = []
  for (let y = 1; y < H - 1; y++)
    for (let x = 1; x < W - 1; x++) {
      if (g[y][x] !== CASE.MUR || (x % 2 === 0 && y % 2 === 0) || (x % 2 === 1 && y % 2 === 1)) continue
      internes.push([x, y])
    }
  for (const [x, y] of internes) if (r() < REGLES.mursFragiles) g[y][x] = CASE.FRAGILE

  // Portes sur les passages entre deux cellules ; chacune est une pièce du musée.
  const passages: [number, number][] = []
  for (let y = 1; y < H - 1; y++)
    for (let x = 1; x < W - 1; x++) {
      if (g[y][x] === CASE.VIDE && (x % 2 === 0) !== (y % 2 === 0) && x + y > 4) passages.push([x, y])
    }
  const portes: Record<string, Porte> = {}
  for (let k = 0; k < REGLES.portes && passages.length; k++) {
    const [x, y] = passages.splice(Math.floor(r() * passages.length), 1)[0]
    g[y][x] = CASE.PORTE
    portes[cle(x, y)] = {
      oeuvre: oeuvres[Math.floor(r() * oeuvres.length)],
      base: Math.floor(r() * EFFETS.length),
      passages: 0,
    }
  }

  g[H - 2][W - 2] = CASE.SORTIE
  return { g, W, H, portes }
}
