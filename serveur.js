/*
 * Petit serveur facultatif, sans dépendance (Node 18+) : npm start
 * - sert le site construit (dossier dist/) sur http://localhost:8046
 * - partage le classement du Dédale entre tous les joueurs (fichier scores.json)
 * Sans ce serveur, le jeu garde le classement dans le navigateur.
 * En développement (npm run dev), Vite relaie /api vers ce serveur s'il tourne.
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const PORT = Number(process.env.PORT) || 8046
const RACINE = path.dirname(fileURLToPath(import.meta.url))
const DIST = path.join(RACINE, 'dist')
const FICHIER = path.join(RACINE, 'scores.json')
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

function lireScores() {
  try {
    const l = JSON.parse(fs.readFileSync(FICHIER, 'utf8'))
    return Array.isArray(l) ? l : []
  } catch {
    return []
  }
}
function json(res, code, data) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' })
  res.end(JSON.stringify(data))
}
function entier(v, max) {
  v = Math.round(Number(v))
  return Number.isFinite(v) && v >= 0 && v <= max ? v : null
}

function servirFichier(res, fichier, code = 200) {
  fs.readFile(fichier, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
      return res.end('Page introuvable')
    }
    const ext = path.extname(fichier)
    const cache = fichier.includes(`${path.sep}assets${path.sep}`) ? 'public, max-age=31536000, immutable' : 'no-cache'
    res.writeHead(code, { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': cache })
    res.end(data)
  })
}

http
  .createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost')

    if (url.pathname === '/api/scores' && req.method === 'GET') {
      const mode = url.searchParams.get('mode') === 'libre' ? 'libre' : 'jour'
      const top = lireScores()
        .filter((s) => s.mode === mode)
        .sort((a, b) => b.score - a.score || a.actions - b.actions)
        .slice(0, 10)
      return json(res, 200, top)
    }

    if (url.pathname === '/api/scores' && req.method === 'POST') {
      let corps = ''
      req.on('data', (c) => {
        corps += c
        if (corps.length > 2000) req.destroy()
      })
      req.on('end', () => {
        try {
          const d = JSON.parse(corps)
          const s = {
            pseudo: String(d.pseudo || '').trim().slice(0, 16),
            mode: d.mode === 'libre' ? 'libre' : 'jour',
            score: entier(d.score, 100000),
            portes: entier(d.portes, 10000),
            actions: entier(d.actions, 100000),
            temps: entier(d.temps, 100000),
            sorti: !!d.sorti,
            date: new Date().toISOString(),
          }
          if (!s.pseudo || [s.score, s.portes, s.actions, s.temps].includes(null)) return json(res, 400, { erreur: 'Score invalide' })
          const tous = lireScores()
          tous.push(s)
          fs.writeFileSync(FICHIER, JSON.stringify(tous.slice(-5000)))
          json(res, 201, s)
        } catch {
          json(res, 400, { erreur: 'JSON invalide' })
        }
      })
      return
    }

    if (url.pathname.startsWith('/api/')) return json(res, 404, { erreur: 'Inconnu' })

    if (!fs.existsSync(path.join(DIST, 'index.html'))) {
      res.writeHead(503, { 'Content-Type': 'text/plain; charset=utf-8' })
      return res.end('Le site n\'est pas encore construit : lancez « npm run build » puis relancez le serveur (ou « npm start »).')
    }

    // Fichiers statiques du dossier dist/, sans jamais en sortir.
    let chemin
    try {
      chemin = decodeURIComponent(url.pathname)
    } catch {
      res.writeHead(400)
      return res.end()
    }
    const fichier = path.resolve(DIST, '.' + chemin)
    if (fichier !== DIST && !fichier.startsWith(DIST + path.sep)) {
      res.writeHead(403)
      return res.end()
    }
    if (fs.existsSync(fichier) && fs.statSync(fichier).isFile()) return servirFichier(res, fichier)
    // Les routes de l'application (/salles/cosmos, /dedale…) renvoient index.html : React Router prend le relais.
    if (!path.extname(chemin)) return servirFichier(res, path.join(DIST, 'index.html'))
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Page introuvable')
  })
  .listen(PORT, () => console.log('Musée ouvert sur http://localhost:' + PORT))
