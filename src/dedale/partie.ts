/*
 * Le moteur d'une partie, indépendant de React : déplacements, portes, laser,
 * séquences spéciales, chrono et effets temporaires.
 */
import { Son } from './son'
import { cle, genererDedale, type Dedale } from './generation'
import { CASE, DIRS, EFFETS, INVERSE, NOMS_DIRECTIONS, REGLES, type Direction, type IdEffet, type Mode } from './regles'
import type { Statut } from '../donnees/types'

export type TypeJournal = 'info' | 'bon' | 'mauvais' | 'special'

export interface Rappels {
  journal: (texte: string, type: TypeJournal) => void
  /** Un effet vient de se déclencher : sert au flash visuel. */
  flash: (bon: boolean) => void
  fin: (sorti: boolean, bonus: number) => void
}

export interface Tir {
  x1: number
  y1: number
  x2: number
  y2: number
  fin: number
}

export interface EtatPartie {
  x: number
  y: number
  dir: Direction
  score: number
  portes: number
  actions: number
  temps: number
  charges: number
  /** Effets temporaires actifs : date de fin (ms). */
  effets: Partial<Record<IdEffet, number>>
  debut: number
  debutPause: number
  vus: Set<string>
  historique: { cle: string; annee: number; statut: Statut }[]
  fini: boolean
  pause: boolean
  tir: Tir | null
}

export function graineDuJour(date = new Date()): string {
  return 'jour-' + date.toISOString().slice(0, 10)
}

export class Partie {
  readonly d: Dedale
  readonly pseudo: string
  readonly mode: Mode
  readonly etat: EtatPartie
  private readonly rappels: Rappels

  constructor(pseudo: string, mode: Mode, rappels: Rappels, graine?: string) {
    this.pseudo = pseudo
    this.mode = mode
    this.rappels = rappels
    this.d = genererDedale(graine ?? (mode === 'jour' ? graineDuJour() : 'libre-' + Date.now()))
    this.etat = {
      x: 1,
      y: 1,
      dir: 'droite',
      score: 0,
      portes: 0,
      actions: 0,
      temps: REGLES.duree,
      charges: REGLES.charges,
      effets: {},
      debut: Date.now(),
      debutPause: 0,
      vus: new Set(),
      historique: [],
      fini: false,
      pause: false,
      tir: null,
    }
    this.reveler()
  }

  /** Ajoute des points en tenant compte des effets « Points doublés » et « Points inversés ». */
  points(n: number): number {
    const e = this.etat.effets
    if (e.miroir) n = -n
    if (e.double) n *= 2
    this.etat.score = Math.max(0, this.etat.score + n)
    return n
  }

  rayonVision(): number {
    return this.etat.effets.brouillard ? REGLES.visionBrouillard : REGLES.vision
  }

  reveler() {
    const r = this.rayonVision()
    const { x: px, y: py, vus } = this.etat
    for (let y = 0; y < this.d.H; y++)
      for (let x = 0; x < this.d.W; x++) {
        if (Math.hypot(x - px, y - py) <= r) vus.add(cle(x, y))
      }
  }

  teleporter() {
    const libres: [number, number][] = []
    for (let y = 1; y < this.d.H - 1; y += 2)
      for (let x = 1; x < this.d.W - 1; x += 2) {
        if (this.d.g[y][x] === CASE.VIDE && Math.abs(x - this.d.W) + Math.abs(y - this.d.H) > 8) libres.push([x, y])
      }
    if (!libres.length) return
    const [x, y] = libres[Math.floor(Math.random() * libres.length)]
    this.etat.x = x
    this.etat.y = y
  }

  /** Secondes de jeu écoulées (hors pauses). */
  secondes(): number {
    return (Date.now() - this.etat.debut) / 1000
  }

  deplacer(dir: Direction) {
    const e = this.etat
    if (e.fini || e.pause) return
    if (e.effets.inverse) dir = INVERSE[dir]
    e.dir = dir
    e.actions++
    const nx = e.x + DIRS[dir][0]
    const ny = e.y + DIRS[dir][1]
    const t = this.d.g[ny][nx]
    if (t === CASE.MUR || t === CASE.FRAGILE) return
    e.x = nx
    e.y = ny
    Son.pas()
    if (t === CASE.PORTE) this.franchir(cle(nx, ny))
    this.reveler()
    if (t === CASE.SORTIE) this.terminer(true)
  }

  private franchir(c: string) {
    const e = this.etat
    const porte = this.d.portes[c]
    // L'effet d'une porte change avec le temps et à chaque passage.
    const cycle = Math.floor(this.secondes() / REGLES.cycleEffets)
    const effet = EFFETS[(porte.base + porte.passages + cycle) % EFFETS.length]
    porte.passages++
    e.portes++
    this.points(REGLES.pointsPorte)
    effet.agir?.(this)
    if (effet.duree) e.effets[effet.id] = Date.now() + effet.duree * 1000
    if (effet.bon) Son.bon()
    else Son.mauvais()
    const o = porte.oeuvre
    this.rappels.journal(`Porte ${o.annee} · ${o.titre} : ${effet.nom} (${effet.texte})`, effet.bon ? 'bon' : 'mauvais')
    this.rappels.flash(!!effet.bon)

    // Séquences spéciales.
    e.historique.push({ cle: c, annee: o.annee, statut: o.statut })
    const h = e.historique.slice(-3)
    if (h.length === 3 && h[0].annee < h[1].annee && h[1].annee < h[2].annee && h[0].cle !== h[2].cle) {
      this.points(150)
      e.temps += 10
      e.historique = []
      Son.combo()
      this.rappels.journal("Séquence spéciale · Saut temporel ! Trois portes dans l'ordre chronologique : +150 points et +10 s", 'special')
    } else if (h.length === 3 && h.every((p) => p.statut === 'imagine')) {
      e.effets.plan = Date.now() + 6000
      e.historique = []
      Son.combo()
      this.rappels.journal("Séquence spéciale · Vision du futur ! Trois souvenirs du futur d'affilée : le plan s'affiche 6 s", 'special')
    }
  }

  tirer() {
    const e = this.etat
    if (e.fini || e.pause) return
    e.actions++
    if (e.charges <= 0) {
      this.rappels.journal('Plus de tir laser. Trouvez une porte « Recharge laser ».', 'mauvais')
      Son.mauvais()
      return
    }
    e.charges--
    Son.laser()
    const [dx, dy] = DIRS[e.dir]
    let x = e.x
    let y = e.y
    const traversable = (t: number) => t === CASE.VIDE || t === CASE.PORTE || t === CASE.SORTIE
    do {
      x += dx
      y += dy
    } while (traversable(this.d.g[y][x]))
    e.tir = { x1: e.x, y1: e.y, x2: x, y2: y, fin: Date.now() + 180 }
    const bordure = x === 0 || y === 0 || x === this.d.W - 1 || y === this.d.H - 1
    if (this.d.g[y][x] === CASE.FRAGILE && !bordure) {
      this.d.g[y][x] = CASE.VIDE
      e.vus.add(cle(x, y))
      this.rappels.journal('Mur fragile détruit : un raccourci s’ouvre !', 'bon')
    } else {
      this.rappels.journal('Le laser rebondit sur un mur solide. Tir perdu.', 'mauvais')
    }
  }

  /** Décrit les alentours pour les personnes qui ne voient pas l'écran. */
  decrire() {
    const e = this.etat
    const d = this.d
    const morceaux = (Object.keys(DIRS) as Direction[]).map((k) => {
      const x = e.x + DIRS[k][0]
      const y = e.y + DIRS[k][1]
      const t = d.g[y][x]
      const quoi =
        t === CASE.MUR
          ? 'mur'
          : t === CASE.FRAGILE
            ? 'mur fragile'
            : t === CASE.PORTE
              ? `porte ${d.portes[cle(x, y)].oeuvre.annee}${d.portes[cle(x, y)].oeuvre.statut === 'imagine' ? ' (souvenir du futur)' : ''}`
              : t === CASE.SORTIE
                ? 'la sortie'
                : 'passage libre'
      return `${NOMS_DIRECTIONS[k]} : ${quoi}`
    })
    const dist = Math.round((Math.abs(d.W - 2 - e.x) + Math.abs(d.H - 2 - e.y)) / 2)
    this.rappels.journal(`Autour de vous, ${morceaux.join(', ')}. Sortie à environ ${dist} cases.`, 'info')
  }

  basculerPause() {
    const e = this.etat
    if (e.fini) return
    e.pause = !e.pause
    if (e.pause) {
      e.debutPause = Date.now()
      this.rappels.journal('Partie en pause.', 'info')
    } else {
      // On décale les horloges pour que la pause ne compte pas.
      const decalage = Date.now() - e.debutPause
      e.debut += decalage
      for (const k of Object.keys(e.effets) as IdEffet[]) e.effets[k]! += decalage
      this.rappels.journal('Reprise de la partie.', 'info')
    }
  }

  /** Avance le chrono de dt secondes et retire les effets expirés. */
  avancer(dt: number) {
    const e = this.etat
    if (e.fini || e.pause) return
    e.temps -= dt
    const maintenant = Date.now()
    let change = false
    for (const k of Object.keys(e.effets) as IdEffet[]) {
      if (e.effets[k]! < maintenant) {
        delete e.effets[k]
        change = true
      }
    }
    if (change) this.reveler()
    if (e.temps <= 0) {
      e.temps = 0
      this.terminer(false)
    }
  }

  terminer(sorti: boolean) {
    const e = this.etat
    if (e.fini) return
    e.fini = true
    const bonus = sorti ? REGLES.bonusSortie + Math.round(e.temps) * REGLES.pointsParSeconde : 0
    e.score += bonus
    Son.arreterMusique()
    if (sorti) Son.combo()
    else Son.mauvais()
    this.rappels.fin(sorti, bonus)
  }
}
