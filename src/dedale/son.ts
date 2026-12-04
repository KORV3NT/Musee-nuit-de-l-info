/*
 * Sons et musique générés avec la Web Audio API : aucun fichier, donc libres de droits.
 */
class Sonorisation {
  ctx: AudioContext | null = null
  actif = true
  private minuterieMusique: number | null = null

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume()
      return
    }
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (AC) this.ctx = new AC()
  }

  note(freq: number, duree: number, type: OscillatorType = 'square', volume = 0.06, quand = 0) {
    if (!this.actif || !this.ctx) return
    const t = this.ctx.currentTime + quand
    const o = this.ctx.createOscillator()
    const v = this.ctx.createGain()
    o.type = type
    o.frequency.setValueAtTime(freq, t)
    v.gain.setValueAtTime(volume, t)
    v.gain.exponentialRampToValueAtTime(0.0001, t + duree)
    o.connect(v)
    v.connect(this.ctx.destination)
    o.start(t)
    o.stop(t + duree)
  }

  pas() {
    this.note(180, 0.05, 'triangle', 0.03)
  }
  bon() {
    this.note(660, 0.1, 'square')
    this.note(880, 0.15, 'square', 0.06, 0.08)
  }
  mauvais() {
    this.note(220, 0.15, 'sawtooth')
    this.note(150, 0.25, 'sawtooth', 0.06, 0.1)
  }
  laser() {
    if (!this.actif || !this.ctx) return
    const t = this.ctx.currentTime
    const o = this.ctx.createOscillator()
    const v = this.ctx.createGain()
    o.type = 'sawtooth'
    o.frequency.setValueAtTime(1400, t)
    o.frequency.exponentialRampToValueAtTime(200, t + 0.2)
    v.gain.setValueAtTime(0.05, t)
    v.gain.exponentialRampToValueAtTime(0.0001, t + 0.2)
    o.connect(v)
    v.connect(this.ctx.destination)
    o.start(t)
    o.stop(t + 0.22)
  }
  combo() {
    ;[523, 659, 784, 1047].forEach((f, i) => this.note(f, 0.18, 'square', 0.06, i * 0.09))
  }

  /** Petite boucle d'ambiance en gamme pentatonique. */
  demarrerMusique() {
    if (!this.ctx || this.minuterieMusique !== null) return
    const gamme = [220, 262, 294, 330, 392, 440, 523]
    let i = 0
    this.minuterieMusique = window.setInterval(() => {
      if (!this.actif) return
      const f = gamme[(i * 3 + (i >> 2)) % gamme.length]
      this.note(f, 0.35, 'triangle', 0.025)
      if (i % 4 === 0) this.note(f / 2, 0.6, 'sine', 0.03)
      i++
    }, 320)
  }

  arreterMusique() {
    if (this.minuterieMusique !== null) window.clearInterval(this.minuterieMusique)
    this.minuterieMusique = null
  }
}

export const Son = new Sonorisation()
