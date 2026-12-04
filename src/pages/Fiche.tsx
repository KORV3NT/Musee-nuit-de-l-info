import { useParams } from 'react-router-dom'
import { Box, Link, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { BadgeStatut, Chapo, FilAriane, usePage } from '../composants/communs'
import { oeuvreParId, oeuvresDeLaSalle, salleParId } from '../donnees/outils'
import type { Oeuvre } from '../donnees/types'
import { POLICE_MONO } from '../theme/theme'
import Introuvable from './Introuvable'

const etiquette = { fontFamily: POLICE_MONO, fontSize: '0.78rem', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'text.secondary' } as const

function VueFiche({ oeuvre: o }: { oeuvre: Oeuvre }) {
  const { musee } = useTheme()
  const refTitre = usePage(o.titre)
  const s = salleParId(o.salle)!
  const futur = o.statut === 'imagine'
  const couleur = futur ? musee.futur : musee.accent
  const voisines = oeuvresDeLaSalle(o.salle)
  const i = voisines.findIndex((x) => x.id === o.id)
  const prec = voisines[i - 1]
  const suiv = voisines[i + 1]

  const cartel = [
    { dt: 'Année', dd: o.annee },
    { dt: 'Par', dd: o.auteurs },
    { dt: 'Salle', dd: <Link href={`/salles/${s.id}`}>{s.nom}</Link> },
    { dt: "N° d'inventaire", dd: <Box component="span" sx={{ fontFamily: POLICE_MONO }}>{o.inventaire}</Box> },
  ]

  return (
    <>
      <FilAriane miettes={[{ libelle: 'Accueil', href: '/' }, { libelle: s.nom, href: `/salles/${s.id}` }, { libelle: o.titre }]} />
      <Box
        component="article"
        sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 2fr) minmax(0, 3fr)' }, gap: { xs: 3, md: 5 }, alignItems: 'start' }}
      >
        <div>
          {o.image ? (
            <Box component="img" src={o.image.src} alt={o.image.alt} sx={{ maxWidth: '100%', borderRadius: '6px', display: 'block' }} />
          ) : (
            <Box
              aria-hidden="true"
              sx={{
                aspectRatio: { xs: '16 / 7', md: '4 / 5' },
                borderRadius: '6px',
                display: 'grid',
                placeItems: 'center',
                border: `1px ${futur ? 'dashed' : 'solid'} ${futur ? musee.futur : musee.trait}`,
                background: `radial-gradient(circle at 50% 30%, color-mix(in srgb, ${couleur} 22%, transparent), transparent 60%), ${musee.surface}`,
              }}
            >
              <Box component="span" sx={{ fontFamily: POLICE_MONO, fontWeight: 600, fontSize: 'clamp(3rem, 2rem + 5vw, 6rem)', color: couleur }}>
                {o.annee}
              </Box>
            </Box>
          )}
        </div>
        <div>
          <Box sx={{ mb: 1.5 }}>
            <BadgeStatut statut={o.statut} />
          </Box>
          <Typography variant="h1" ref={refTitre} tabIndex={-1}>
            {o.titre}
          </Typography>
          <Chapo>{o.resume}</Chapo>
          <Box
            component="dl"
            sx={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 11rem), 1fr))',
              gap: '0.75rem 1.5rem',
              borderBlock: `1px solid ${musee.trait}`,
              py: 2,
              my: 3,
            }}
          >
            {cartel.map((c) => (
              <div key={c.dt}>
                <Box component="dt" sx={etiquette}>
                  {c.dt}
                </Box>
                <Box component="dd" sx={{ m: 0 }}>
                  {c.dd}
                </Box>
              </div>
            ))}
          </Box>
          <Typography variant="h2" sx={{ fontSize: '1.3rem', mt: 4 }}>
            L'histoire
          </Typography>
          <Typography sx={{ maxWidth: '68ch' }}>{o.texte}</Typography>
          <Typography variant="h2" sx={{ fontSize: '1.3rem', mt: 4 }}>
            Pourquoi c'est une réussite
          </Typography>
          <Typography sx={{ maxWidth: '68ch' }}>{o.pourquoi}</Typography>
          {o.anecdote && (
            <Box
              component="aside"
              aria-label="Le saviez-vous ?"
              sx={{ bgcolor: 'background.paper', borderLeft: `4px solid ${musee.accent}`, px: 2.5, py: 2, borderRadius: '0 6px 6px 0', mt: 4 }}
            >
              <Typography sx={{ m: 0 }}>
                <strong>Le saviez-vous ?</strong> {o.anecdote}
              </Typography>
            </Box>
          )}
        </div>
      </Box>
      <Box
        component="nav"
        aria-label="Autres pièces de la salle"
        sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mt: 6, borderTop: 1, borderColor: 'divider', pt: 3 }}
      >
        {[prec, suiv].map((v, k) =>
          v ? (
            <Link
              key={v.id}
              href={`/pieces/${v.id}`}
              rel={k === 0 ? 'prev' : 'next'}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                color: 'text.primary',
                textDecoration: 'none',
                fontWeight: 700,
                textAlign: { xs: 'left', sm: k === 0 ? 'left' : 'right' },
                gridColumn: { sm: k === 0 ? 1 : 2 },
                '&:hover': { color: musee.accent },
              }}
            >
              <Box component="span" sx={{ ...etiquette, fontSize: '0.8rem', fontWeight: 400 }}>
                {k === 0 ? 'Pièce précédente' : 'Pièce suivante'}
              </Box>
              {v.titre}
            </Link>
          ) : null,
        )}
      </Box>
    </>
  )
}

/** /pieces/:id : le cartel complet d'une pièce. */
export default function Fiche() {
  const { id } = useParams()
  const o = oeuvreParId(id)
  if (!o) return <Introuvable quoi="Pièce" />
  return <VueFiche key={o.id} oeuvre={o} />
}
