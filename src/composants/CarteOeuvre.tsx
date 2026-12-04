import { Box, Link, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import type { Oeuvre } from '../donnees/types'
import { salleParId } from '../donnees/outils'
import { POLICE_MONO } from '../theme/theme'
import { BadgeStatut, lienEtire, styleCarte } from './communs'

interface Props {
  oeuvre: Oeuvre
  /** Niveau de titre selon la page (h2 dans une liste principale, h3 sous une section). */
  niveau?: 'h2' | 'h3'
  /** Fond de la carte quand elle est posée sur une surface (exposition éphémère). */
  surFond?: boolean
}

/** Le cartel d'une pièce. Les souvenirs du futur ont un cadre en pointillés ET un badge texte. */
export function CarteOeuvre({ oeuvre: o, niveau = 'h3', surFond = false }: Props) {
  const { musee } = useTheme()
  const futur = o.statut === 'imagine'
  const salle = salleParId(o.salle)
  return (
    <Box
      component="li"
      data-statut={o.statut}
      sx={{ ...styleCarte(futur ? musee.futur : musee.trait, musee.accent, futur), ...(surFond ? { bgcolor: 'background.default' } : {}) }}
    >
      <Typography
        aria-hidden="true"
        sx={{ fontFamily: POLICE_MONO, fontSize: '1.6rem', fontWeight: 600, color: futur ? musee.futur : musee.accent, fontVariantNumeric: 'tabular-nums' }}
      >
        {o.annee}
      </Typography>
      <Typography variant="h4" component={niveau} sx={{ fontSize: '1.15rem', mt: 0.5, mb: 0.5 }}>
        <Link href={`/pieces/${o.id}`} sx={lienEtire}>
          {o.titre}
          <span className="sr-only">, {o.annee}</span>
        </Link>
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
        {o.resume}
      </Typography>
      <Box sx={{ mt: 'auto', display: 'flex', flexWrap: 'wrap', gap: '0.4rem 0.75rem', alignItems: 'center', fontSize: '0.85rem' }}>
        <BadgeStatut statut={o.statut} />
        {salle && (
          <Box component="span" sx={{ color: 'text.secondary' }}>
            {salle.nom}
          </Box>
        )}
      </Box>
    </Box>
  )
}
