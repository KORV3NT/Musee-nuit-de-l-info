/*
 * /dedale : Le Dédale des souvenirs, attraction du musée (défi Laser Game Evolution).
 * Le moteur (src/dedale/partie.ts) ne connaît pas React ; cette page s'occupe des écrans,
 * des commandes, du HUD, du journal et du classement.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  useMediaQuery,
} from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { TitrePage, usePage } from '../composants/communs'
import { ecrire, lire } from '../donnees/outils'
import { ajouterScore, lireClassement, type Score, type Source } from '../dedale/classement'
import { dessiner } from '../dedale/dessin'
import { Partie, type TypeJournal } from '../dedale/partie'
import { EFFETS, NOMS_EFFETS, REGLES, type Direction, type IdEffet, type Mode } from '../dedale/regles'
import { Son } from '../dedale/son'
import { POLICE_MONO, POLICE_TEXTE } from '../theme/theme'

type Ecran = 'accueil' | 'jeu' | 'fin'

interface LigneJournal {
  id: number
  texte: string
  type: TypeJournal
}

interface Hud {
  score: number
  temps: number
  portes: number
  charges: number
  actions: number
  effets: string
  pause: boolean
}

interface Resultat {
  sorti: boolean
  bonus: number
  score: number
  portes: number
  actions: number
  temps: number
}

const TOUCHES: Record<string, Direction> = {
  ArrowUp: 'haut',
  ArrowDown: 'bas',
  ArrowLeft: 'gauche',
  ArrowRight: 'droite',
  z: 'haut',
  w: 'haut',
  s: 'bas',
  q: 'gauche',
  a: 'gauche',
  d: 'droite',
}

// Flash visuel quand une porte s'ouvre (désactivé si l'utilisateur réduit les animations).
const FLASH_MAUVAIS: Keyframe[] = [{ transform: 'none' }, { transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }]
const flashBon = (couleur: string): Keyframe[] => [{ boxShadow: `0 0 0 4px ${couleur}` }, { boxShadow: '0 0 0 0 transparent' }]

function lireHud(p: Partie): Hud {
  const e = p.etat
  const maintenant = Date.now()
  const effets = (Object.keys(e.effets) as IdEffet[]).map((k) => `${NOMS_EFFETS[k]} ${Math.max(0, Math.ceil((e.effets[k]! - maintenant) / 1000))} s`)
  return {
    score: e.score,
    temps: Math.ceil(e.temps),
    portes: e.portes,
    charges: e.charges,
    actions: e.actions,
    effets: effets.length ? effets.join(' · ') : 'aucun',
    pause: e.pause,
  }
}

const etiquetteHud = { fontFamily: POLICE_MONO, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'text.secondary' } as const
const valeurHud = { m: 0, fontFamily: POLICE_MONO, fontSize: '1.4rem', fontWeight: 600, fontVariantNumeric: 'tabular-nums' } as const

export default function Dedale() {
  const { musee } = useTheme()
  const refTitre = usePage('Le Dédale des souvenirs')
  const reduitMouvement = useMediaQuery('(prefers-reduced-motion: reduce)', { noSsr: true })

  const [ecran, setEcran] = useState<Ecran>('accueil')
  const [pseudo, setPseudo] = useState(() => lire('pseudo') ?? '')
  const [erreurPseudo, setErreurPseudo] = useState(false)
  const [mode, setMode] = useState<Mode>('jour')
  const [son, setSon] = useState(true)
  const [musique, setMusique] = useState(false)
  const [hud, setHud] = useState<Hud | null>(null)
  const [journal, setJournal] = useState<LigneJournal[]>([])
  const [annonce, setAnnonce] = useState('')
  const [resultat, setResultat] = useState<Resultat | null>(null)
  const [modeClassement, setModeClassement] = useState<Mode>('jour')
  const [classement, setClassement] = useState<{ scores: Score[]; source: Source } | null>(null)

  const refPartie = useRef<Partie | null>(null)
  const refCanvas = useRef<HTMLCanvasElement>(null)
  const refPseudo = useRef<HTMLInputElement>(null)
  const refFin = useRef<HTMLHeadingElement>(null)
  const refZone = useRef<HTMLDivElement>(null)
  const refReduit = useRef(reduitMouvement)
  useEffect(() => {
    refCouleurs.current = musee
    refReduit.current = reduitMouvement
  }, [musee, reduitMouvement])
  const refCouleurs = useRef(musee)
  const idJournal = useRef(0)

  const chargerClassement = useCallback((m: Mode) => {
    setModeClassement(m)
    void lireClassement(m).then(setClassement)
  }, [])

  useEffect(() => {
    void lireClassement('jour').then(setClassement)
  }, [])

  const ajouterJournal = useCallback((texte: string, type: TypeJournal) => {
    idJournal.current++
    const ligne = { id: idJournal.current, texte, type }
    setJournal((j) => [ligne, ...j].slice(0, 6))
    setAnnonce(texte)
  }, [])

  const demarrer = useCallback(
    (nom: string, m: Mode) => {
      Son.init()
      Son.actif = son
      setJournal([])
      setResultat(null)
      const partie = new Partie(nom, m, {
        journal: ajouterJournal,
        flash: (bon) => {
          if (refReduit.current || !refZone.current?.animate) return
          refZone.current.animate(bon ? flashBon(refCouleurs.current.accent) : FLASH_MAUVAIS, { duration: 400, easing: 'ease-out' })
        },
        fin: (sorti, bonus) => {
          const e = partie.etat
          const r: Resultat = { sorti, bonus, score: e.score, portes: e.portes, actions: e.actions, temps: Math.round(partie.secondes()) }
          setResultat(r)
          setEcran('fin')
          const entree: Score = { pseudo: nom, mode: m, score: r.score, portes: r.portes, actions: r.actions, temps: r.temps, sorti, date: new Date().toISOString() }
          void ajouterScore(entree).then(() => chargerClassement(m))
        },
      })
      refPartie.current = partie
      setHud(lireHud(partie))
      setEcran('jeu')
      ajouterJournal(`C'est parti, ${nom} ! Trouvez la sortie en bas à droite.`, 'info')
      if (musique) Son.demarrerMusique()
    },
    [ajouterJournal, chargerClassement, musique, son],
  )

  // Boucle de jeu : chrono, effets temporaires, dessin et HUD.
  useEffect(() => {
    if (ecran !== 'jeu') return
    refCanvas.current?.focus()
    let dernier = 0
    let id = 0
    let dernierHud = ''
    const boucle = (t: number) => {
      const p = refPartie.current
      if (!p || p.etat.fini) return
      const dt = dernier ? (t - dernier) / 1000 : 0
      dernier = t
      p.avancer(dt)
      if (refCanvas.current) dessiner(refCanvas.current, p, refCouleurs.current, reduitMouvement)
      const h = lireHud(p)
      const s = JSON.stringify(h)
      if (s !== dernierHud) {
        dernierHud = s
        setHud(h)
      }
      if (!p.etat.fini) id = requestAnimationFrame(boucle)
    }
    id = requestAnimationFrame(boucle)
    return () => cancelAnimationFrame(id)
  }, [ecran, reduitMouvement])

  // Fin de partie : focus sur le titre du résultat.
  useEffect(() => {
    if (ecran === 'fin') refFin.current?.focus()
  }, [ecran])

  // On coupe la musique en quittant la page. window.DEDALE sert aux tests dans la console.
  useEffect(() => {
    ;(window as unknown as { DEDALE: unknown }).DEDALE = { REGLES, EFFETS, partie: () => refPartie.current }
    return () => Son.arreterMusique()
  }, [])

  // Commandes clavier pendant la partie.
  useEffect(() => {
    if (ecran !== 'jeu') return
    const surTouche = (ev: KeyboardEvent) => {
      const p = refPartie.current
      if (!p || p.etat.fini || ev.altKey || ev.ctrlKey || ev.metaKey) return
      const cible = (ev.target as HTMLElement).tagName
      if (cible === 'INPUT' || cible === 'SELECT' || cible === 'TEXTAREA') return
      const k = ev.key.length === 1 ? ev.key.toLowerCase() : ev.key
      // Espace et Entrée gardent leur rôle sur un bouton.
      if (cible === 'BUTTON' && (k === ' ' || k === 'Enter')) return
      if (TOUCHES[k]) {
        ev.preventDefault()
        p.deplacer(TOUCHES[k])
      } else if (k === ' ' || k === 'x') {
        ev.preventDefault()
        p.tirer()
      } else if (k === 'p') {
        ev.preventDefault()
        p.basculerPause()
      } else if (k === 'e') {
        ev.preventDefault()
        p.decrire()
      }
    }
    document.addEventListener('keydown', surTouche)
    return () => document.removeEventListener('keydown', surTouche)
  }, [ecran])

  function soumettre(ev: React.FormEvent) {
    ev.preventDefault()
    const nom = pseudo.trim().slice(0, 16)
    if (!nom) {
      setErreurPseudo(true)
      refPseudo.current?.focus()
      return
    }
    setErreurPseudo(false)
    ecrire('pseudo', nom)
    demarrer(nom, mode)
  }

  const agir = (f: (p: Partie) => void) => () => {
    const p = refPartie.current
    if (p && !p.etat.fini) f(p)
  }

  const cadre = { bgcolor: 'background.paper', borderRadius: '6px', p: 'clamp(1.25rem, 3vw, 2rem)' }

  return (
    <>
      <TitrePage
        refTitre={refTitre}
        surtitre="Attraction · Défi Laser Game Evolution"
        titre="Le Dédale des souvenirs"
        chapo="Les réserves du musée sont devenues un labyrinthe. Chaque porte est une pièce de la collection et cache un effet qui change avec le temps. Franchissez-en un maximum et trouvez la sortie avant que vos souvenirs du futur ne s'effacent."
      />

      {ecran === 'accueil' && (
        <Box
          component="section"
          aria-labelledby="titre-regles"
          sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 3fr) minmax(0, 2fr)' }, gap: 4, alignItems: 'start' }}
        >
          <div>
            <Typography variant="h2" id="titre-regles">
              Les règles
            </Typography>
            <Box component="ul" sx={{ listStyle: 'disc', pl: 2.5, mb: 2, '& li': { mb: 1 } }}>
              <li>
                <strong>Déplacez-vous</strong> avec les flèches ou <kbd>Z</kbd> <kbd>Q</kbd> <kbd>S</kbd> <kbd>D</kbd>, ou avec les boutons sous le dédale.
              </li>
              <li>
                <strong>Chaque porte</strong> rapporte {REGLES.pointsPorte} points et déclenche un effet caché : bonus, malus, commandes inversées,
                téléportation… Le même passage ne fait pas toujours le même effet.
              </li>
              <li>
                <strong>Tirez au laser</strong> avec <kbd>Espace</kbd> sur les murs fissurés pour ouvrir des raccourcis. Sur un mur solide, le tir est perdu.
              </li>
              <li>
                <strong>La sortie</strong> est en bas à droite. Chaque seconde restante rapporte {REGLES.pointsParSeconde} points.
              </li>
              <li>
                <strong>Indice :</strong> les historiens adorent l'ordre chronologique. Certaines séquences de portes déclenchent des effets spéciaux.
              </li>
            </Box>
            <Typography>
              Portes ambrées à trait plein : faits réels. Portes en pointillés bleus : souvenirs du futur. <kbd>E</kbd> décrit les alentours, <kbd>P</kbd> met
              en pause.
            </Typography>
          </div>
          <Box
            component="form"
            noValidate
            onSubmit={soumettre}
            aria-labelledby="titre-depart"
            sx={{ ...cadre, display: 'flex', flexDirection: 'column', gap: 2.5, border: `1px solid ${musee.accent}`, p: 3 }}
          >
            <Typography variant="h2" id="titre-depart" sx={{ m: 0 }}>
              Entrer dans le dédale
            </Typography>
            <TextField
              id="pseudo"
              label="Votre pseudo"
              value={pseudo}
              onChange={(e) => setPseudo(e.target.value)}
              required
              error={erreurPseudo}
              inputRef={refPseudo}
              autoComplete="nickname"
              helperText={erreurPseudo ? '⚠ Saisissez un pseudo pour entrer dans le classement.' : '16 caractères maximum, affiché dans le classement.'}
              slotProps={{ htmlInput: { maxLength: 16 }, inputLabel: { shrink: true }, formHelperText: { sx: { mx: 0, fontWeight: erreurPseudo ? 700 : 400 } } }}
              sx={{ mt: 1 }}
            />
            <TextField
              id="mode"
              select
              label="Mode de jeu"
              value={mode}
              onChange={(e) => setMode(e.target.value as Mode)}
              helperText="Défi du jour : le même dédale pour tout le monde, idéal pour comparer les scores. Exploration : un nouveau dédale à chaque partie."
              slotProps={{ select: { native: true }, inputLabel: { shrink: true }, formHelperText: { sx: { mx: 0 } } }}
            >
              <option value="jour">Défi du jour</option>
              <option value="libre">Exploration</option>
            </TextField>
            <Button type="submit" variant="contained">
              Entrer dans le dédale
            </Button>
          </Box>
        </Box>
      )}

      {ecran === 'jeu' && hud && (
        <Box component="section" aria-label="Partie en cours">
          <Box component="dl" sx={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 1.75rem', m: 0, mb: 1.5 }}>
            {(
              [
                ['Score', hud.score],
                ['Temps', `${hud.temps} s`],
                ['Portes', hud.portes],
                ['Tirs laser', hud.charges],
                ['Actions', hud.actions],
              ] as const
            ).map(([dt, dd]) => (
              <Box key={dt} sx={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <Box component="dt" sx={etiquetteHud}>
                  {dt}
                </Box>
                <Box component="dd" sx={{ ...valeurHud, color: dt === 'Temps' && hud.temps < 20 ? musee.accent : 'text.primary' }}>
                  {dd}
                  {dt === 'Temps' && hud.temps < 20 && (
                    <Box component="span" sx={{ fontSize: '0.8rem', ml: 0.75, fontFamily: POLICE_TEXTE }}>
                      vite !
                    </Box>
                  )}
                </Box>
              </Box>
            ))}
            <Box sx={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
              <Box component="dt" sx={etiquetteHud}>
                Effets actifs
              </Box>
              <Box component="dd" sx={{ m: 0, fontSize: '0.95rem', color: musee.futur, pt: 0.5 }}>
                {hud.effets}
              </Box>
            </Box>
          </Box>

          <Box ref={refZone} sx={{ border: 1, borderColor: 'divider', borderRadius: '6px', overflow: 'hidden', bgcolor: 'background.default' }}>
            <Box
              component="canvas"
              ref={refCanvas}
              tabIndex={0}
              role="img"
              aria-label="Le dédale vu de dessus. Utilisez les flèches pour vous déplacer et la touche E pour entendre ce qui vous entoure."
              sx={{ display: 'block', width: '100%' }}
            />
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', flexDirection: { xs: 'column', sm: 'row' }, gap: '1rem 2rem', alignItems: { xs: 'stretch', sm: 'center' }, mt: 2 }}>
            <Box
              role="group"
              aria-label="Déplacements"
              sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 3.2rem)', gridTemplateRows: 'repeat(3, 3.2rem)', gap: 0.5, alignSelf: 'center' }}
            >
              {(
                [
                  ['haut', '↑', 'Haut', '1 / 2'],
                  ['gauche', '←', 'Gauche', '2 / 1'],
                  ['droite', '→', 'Droite', '2 / 3'],
                  ['bas', '↓', 'Bas', '3 / 2'],
                ] as const
              ).map(([dir, fleche, nom, zone]) => (
                <Button key={dir} variant="outlined" onClick={agir((p) => p.deplacer(dir))} sx={{ gridArea: zone, minWidth: 0, p: 0, fontSize: '1.3rem' }}>
                  <span aria-hidden="true">{fleche}</span>
                  <span className="sr-only">{nom}</span>
                </Button>
              ))}
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem 0.75rem', alignItems: 'center', flex: 1, minWidth: 0 }}>
              <Button variant="contained" onClick={agir((p) => p.tirer())}>
                Tirer au laser
              </Button>
              <Button variant="outlined" onClick={agir((p) => p.decrire())}>
                Décrire autour de moi
              </Button>
              <Button variant="outlined" aria-pressed={hud.pause} onClick={agir((p) => p.basculerPause())}>
                {hud.pause ? 'Reprendre' : 'Pause'}
              </Button>
              <Button variant="outlined" onClick={agir((p) => p.terminer(false))}>
                Abandonner
              </Button>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={son}
                    onChange={(e) => {
                      setSon(e.target.checked)
                      Son.actif = e.target.checked
                    }}
                  />
                }
                label="Effets sonores"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    checked={musique}
                    onChange={(e) => {
                      setMusique(e.target.checked)
                      if (e.target.checked) {
                        Son.init()
                        Son.demarrerMusique()
                      } else Son.arreterMusique()
                    }}
                  />
                }
                label="Musique"
              />
            </Box>
          </Box>

          <h2 className="sr-only">Journal de la partie</h2>
          <Box component="ol" sx={{ listStyle: 'none', p: 0, mt: 2, display: 'flex', flexDirection: 'column', gap: 0.5, fontSize: '0.95rem' }}>
            {journal.map((l, i) => (
              <Box
                component="li"
                key={l.id}
                sx={{
                  py: 0.5,
                  px: 1.5,
                  borderLeft: '3px solid',
                  borderLeftStyle: l.type === 'mauvais' ? 'dashed' : 'solid',
                  borderLeftColor: l.type === 'bon' ? musee.accent : l.type === 'special' ? musee.futur : musee.trait,
                  color: i === 0 ? 'text.primary' : 'text.secondary',
                  fontWeight: l.type === 'special' ? 700 : 400,
                }}
              >
                {l.texte}
              </Box>
            ))}
          </Box>
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {annonce}
          </p>
        </Box>
      )}

      {ecran === 'fin' && resultat && (
        <Box component="section" aria-labelledby="fin-titre" sx={{ ...cadre, border: `1px solid ${musee.accent}` }}>
          <Typography variant="h2" id="fin-titre" ref={refFin} tabIndex={-1}>
            {resultat.sorti ? 'Vous êtes sorti du dédale !' : 'Le temps est écoulé…'}
          </Typography>
          <Typography>
            {resultat.sorti
              ? `Bonus de sortie : ${resultat.bonus} points (${REGLES.bonusSortie} + ${REGLES.pointsParSeconde} par seconde restante).`
              : 'Vos souvenirs du futur se sont effacés avant la sortie. Retentez votre chance !'}
          </Typography>
          <Box component="dl" sx={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 2.5rem', mt: 3 }}>
            {(
              [
                ['points', resultat.score],
                ['portes franchies', resultat.portes],
                ['actions', resultat.actions],
                ['durée', `${resultat.temps} s`],
              ] as const
            ).map(([dt, dd]) => (
              <Box key={dt} sx={{ display: 'flex', flexDirection: 'column' }}>
                <Box component="dt" sx={{ order: 2, color: 'text.secondary', fontSize: '0.95rem' }}>
                  {dt}
                </Box>
                <Box component="dd" sx={{ order: 1, m: 0, fontFamily: POLICE_MONO, fontSize: '2rem', fontWeight: 600 }}>
                  {dd}
                </Box>
              </Box>
            ))}
          </Box>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 3 }}>
            <Button variant="contained" onClick={() => refPartie.current && demarrer(refPartie.current.pseudo, refPartie.current.mode)}>
              Rejouer
            </Button>
            <Button
              variant="outlined"
              onClick={() => {
                setEcran('accueil')
                setTimeout(() => refPseudo.current?.focus(), 0)
              }}
            >
              Changer de pseudo ou de mode
            </Button>
          </Box>
        </Box>
      )}

      <Box component="section" aria-labelledby="titre-classement" sx={{ mt: 8 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.5rem 1rem', mb: 2.5 }}>
          <Typography variant="h2" id="titre-classement" sx={{ m: 0 }}>
            Classement
          </Typography>
          <TextField
            id="classement-mode"
            select
            size="small"
            label="Mode"
            value={modeClassement}
            onChange={(e) => chargerClassement(e.target.value as Mode)}
            slotProps={{ select: { native: true }, inputLabel: { shrink: true } }}
            sx={{ minWidth: '12rem' }}
          >
            <option value="jour">Défi du jour</option>
            <option value="libre">Exploration</option>
          </TextField>
        </Box>
        <Typography color="text.secondary" sx={{ fontSize: '0.95rem', mb: 2 }}>
          {classement?.source === 'serveur'
            ? 'Classement partagé sur le serveur du musée.'
            : 'Classement enregistré dans ce navigateur uniquement (aucun serveur détecté).'}
        </Typography>
        <TableContainer>
          <Table size="small" sx={{ fontVariantNumeric: 'tabular-nums' }}>
            <caption className="sr-only">Les 10 meilleurs scores, mode {modeClassement === 'jour' ? 'Défi du jour' : 'Exploration'}</caption>
            <TableHead>
              <TableRow>
                {['Rang', 'Pseudo', 'Score', 'Portes', 'Actions', 'Durée', 'Sorti'].map((t) => (
                  <TableCell key={t} scope="col" sx={etiquetteHud}>
                    {t}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {classement && classement.scores.length > 0 ? (
                classement.scores.map((s, i) => (
                  <TableRow key={`${s.date}-${i}`}>
                    <TableCell>{i + 1}</TableCell>
                    <TableCell component="th" scope="row" sx={{ fontWeight: 700, color: i === 0 ? musee.accent : 'text.primary' }}>
                      {s.pseudo}
                    </TableCell>
                    <TableCell>{s.score}</TableCell>
                    <TableCell>{s.portes}</TableCell>
                    <TableCell>{s.actions}</TableCell>
                    <TableCell>{s.temps} s</TableCell>
                    <TableCell>{s.sorti ? 'Oui' : 'Non'}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7}>Aucun score pour l'instant. Soyez la première ou le premier !</TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  )
}
