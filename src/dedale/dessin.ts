/*
 * Dessin du dédale sur un canvas, vu de dessus.
 * Portes ambrées pleines : faits réels. Portes en pointillés bleus : souvenirs du futur
 * (la forme du trait distingue les deux, pas seulement la couleur).
 */
import type { CouleursMusee } from '../theme/theme'
import { cle } from './generation'
import { CASE, DIRS } from './regles'
import type { Partie } from './partie'

export function dessiner(canvas: HTMLCanvasElement, p: Partie, c: CouleursMusee, reduitMouvement: boolean) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const { d, etat: e } = p
  const largeur = canvas.clientWidth
  if (!largeur) return
  const taille = largeur / d.W
  const hauteur = taille * d.H
  const ratio = window.devicePixelRatio || 1
  if (canvas.width !== Math.round(largeur * ratio) || canvas.height !== Math.round(hauteur * ratio)) {
    canvas.width = Math.round(largeur * ratio)
    canvas.height = Math.round(hauteur * ratio)
    canvas.style.height = hauteur + 'px'
  }
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
  ctx.fillStyle = c.fond
  ctx.fillRect(0, 0, largeur, hauteur)
  const plan = !!e.effets.plan
  const rayon = p.rayonVision()

  for (let y = 0; y < d.H; y++)
    for (let x = 0; x < d.W; x++) {
      const k = cle(x, y)
      const visible = plan || Math.hypot(x - e.x, y - e.y) <= rayon
      if (!visible && !e.vus.has(k)) continue
      ctx.globalAlpha = visible ? 1 : 0.35
      const t = d.g[y][x]
      const px = x * taille
      const py = y * taille
      if (t === CASE.MUR) {
        ctx.fillStyle = c.mur
        ctx.fillRect(px, py, taille + 0.5, taille + 0.5)
      } else if (t === CASE.FRAGILE) {
        // Mur fissuré : destructible au laser.
        ctx.fillStyle = c.mur
        ctx.fillRect(px, py, taille + 0.5, taille + 0.5)
        ctx.strokeStyle = c.fond
        ctx.lineWidth = Math.max(1.5, taille / 10)
        ctx.beginPath()
        ctx.moveTo(px + taille * 0.2, py + taille * 0.3)
        ctx.lineTo(px + taille * 0.5, py + taille * 0.55)
        ctx.lineTo(px + taille * 0.35, py + taille * 0.8)
        ctx.moveTo(px + taille * 0.5, py + taille * 0.55)
        ctx.lineTo(px + taille * 0.8, py + taille * 0.4)
        ctx.stroke()
      } else {
        ctx.fillStyle = c.surface
        ctx.fillRect(px, py, taille + 0.5, taille + 0.5)
        if (t === CASE.PORTE) {
          const o = d.portes[k].oeuvre
          const futur = o.statut === 'imagine'
          const coul = futur ? c.futur : c.accent
          ctx.strokeStyle = coul
          ctx.lineWidth = Math.max(1.5, taille / 10)
          if (futur) ctx.setLineDash([taille / 6, taille / 8])
          ctx.strokeRect(px + taille * 0.15, py + taille * 0.15, taille * 0.7, taille * 0.7)
          ctx.setLineDash([])
          if (taille >= 22) {
            ctx.fillStyle = coul
            ctx.font = `600 ${Math.floor(taille * 0.28)}px 'IBM Plex Mono', monospace`
            ctx.textAlign = 'center'
            ctx.textBaseline = 'middle'
            ctx.fillText(String(o.annee).slice(2), px + taille / 2, py + taille / 2)
          }
        } else if (t === CASE.SORTIE) {
          ctx.fillStyle = c.accent
          ctx.fillRect(px + taille * 0.1, py + taille * 0.1, taille * 0.8, taille * 0.8)
          ctx.fillStyle = c.surAccent
          ctx.font = `700 ${Math.floor(taille * 0.45)}px system-ui, sans-serif`
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText('⇲', px + taille / 2, py + taille / 2)
        }
      }
    }
  ctx.globalAlpha = 1

  // Tir laser
  if (e.tir && e.tir.fin > Date.now()) {
    ctx.strokeStyle = c.accent
    ctx.lineWidth = Math.max(2, taille / 6)
    ctx.beginPath()
    ctx.moveTo((e.tir.x1 + 0.5) * taille, (e.tir.y1 + 0.5) * taille)
    ctx.lineTo((e.tir.x2 + 0.5) * taille, (e.tir.y2 + 0.5) * taille)
    ctx.stroke()
  }

  // Joueur : un point lumineux avec un indicateur de direction.
  const cx = (e.x + 0.5) * taille
  const cy = (e.y + 0.5) * taille
  if (!reduitMouvement) {
    const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, taille * 1.2)
    halo.addColorStop(0, c.texte)
    halo.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.globalAlpha = 0.18 + 0.08 * Math.sin(Date.now() / 250)
    ctx.fillStyle = halo
    ctx.fillRect(cx - taille * 1.2, cy - taille * 1.2, taille * 2.4, taille * 2.4)
    ctx.globalAlpha = 1
  }
  ctx.fillStyle = e.effets.inverse ? c.futur : c.texte
  ctx.beginPath()
  ctx.arc(cx, cy, taille * 0.32, 0, Math.PI * 2)
  ctx.fill()
  const [dx, dy] = DIRS[e.dir]
  ctx.fillStyle = c.accent
  ctx.beginPath()
  ctx.arc(cx + dx * taille * 0.3, cy + dy * taille * 0.3, taille * 0.12, 0, Math.PI * 2)
  ctx.fill()

  // Voile de pause
  if (e.pause) {
    ctx.fillStyle = c.fond
    ctx.globalAlpha = 0.75
    ctx.fillRect(0, 0, largeur, hauteur)
    ctx.globalAlpha = 1
    ctx.fillStyle = c.texte
    ctx.font = `700 ${Math.floor(taille * 1.2)}px 'Bricolage Grotesque', system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('Pause', largeur / 2, hauteur / 2)
  }
}
