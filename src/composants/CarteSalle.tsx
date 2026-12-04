import { Box, Link, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import type { Salle } from '../donnees/types'
import { oeuvresDeLaSalle, pluriel } from '../donnees/outils'
import { POLICE_MONO } from '../theme/theme'
import { lienEtire, styleCarte } from './communs'

/** Carte d'une salle : accroche courte sur l'accueil, description longue sur le plan. */
export function CarteSalle({ salle: s, niveau, longue = false }: { salle: Salle; niveau: 'h2' | 'h3'; longue?: boolean }) {
  const { musee } = useTheme()
  const n = oeuvresDeLaSalle(s.id).length
  return (
    <Box component="li" sx={styleCarte(musee.trait, musee.accent)}>
      <Typography variant="h3" component={niveau} sx={{ fontSize: '1.25rem' }}>
        <Link href={`/salles/${s.id}`} sx={lienEtire}>
          {s.nom}
        </Link>
      </Typography>
      <Typography color="text.secondary" sx={{ mb: 1 }}>
        {longue ? s.description : s.accroche}
      </Typography>
      <Typography color="text.secondary" sx={{ fontFamily: POLICE_MONO, fontSize: '0.82rem', mt: 'auto' }}>
        {pluriel(n, 'pièce', 'pièces')} · {s.etage}
      </Typography>
    </Box>
  )
}
