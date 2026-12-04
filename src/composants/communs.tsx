/*
 * Petits composants partagés par toutes les pages.
 */
import { useEffect, useRef, type ReactNode } from 'react'
import { Box, Breadcrumbs, Link, Typography } from '@mui/material'
import { useTheme, type SxProps, type Theme } from '@mui/material/styles'
import type { Statut } from '../donnees/types'
import { POLICE_MONO } from '../theme/theme'

const SUFFIXE_TITRE = 'Musée des réussites 2006–2046'
let premierAffichage = true

/**
 * À appeler en haut de chaque page : met à jour le titre de l'onglet et, après une
 * navigation, place le focus sur le titre h1 pour que les lecteurs d'écran l'annoncent.
 * Renvoie la référence à poser sur le h1.
 */
export function usePage(titre: string) {
  const refTitre = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    document.title = titre === SUFFIXE_TITRE ? titre : `${titre} · ${SUFFIXE_TITRE}`
    if (premierAffichage) {
      premierAffichage = false
      return
    }
    window.scrollTo(0, 0)
    refTitre.current?.focus({ preventScroll: true })
  }, [titre])
  return refTitre
}

/** Badge texte + cadre : l'information ne passe jamais par la couleur seule. */
export function BadgeStatut({ statut }: { statut: Statut }) {
  const { musee } = useTheme()
  const futur = statut === 'imagine'
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-block',
        fontFamily: POLICE_MONO,
        fontSize: '0.75rem',
        fontWeight: 600,
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        px: 1,
        py: '0.1rem',
        borderRadius: '3px',
        border: '1px solid currentColor',
        borderStyle: futur ? 'dashed' : 'solid',
        lineHeight: 1.5,
        color: futur ? musee.futur : musee.reel,
      }}
    >
      {futur ? 'Souvenir du futur' : 'Fait réel'}
    </Box>
  )
}

export function Surtitre({ children }: { children: ReactNode }) {
  return (
    <Typography variant="overline" component="p" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
      {children}
    </Typography>
  )
}

interface PropsTitrePage {
  surtitre?: ReactNode
  titre: string
  chapo?: ReactNode
  refTitre: React.RefObject<HTMLHeadingElement | null>
}

export function TitrePage({ surtitre, titre, chapo, refTitre }: PropsTitrePage) {
  return (
    <Box sx={{ mb: 4 }}>
      {surtitre && <Surtitre>{surtitre}</Surtitre>}
      <Typography variant="h1" ref={refTitre} tabIndex={-1}>
        {titre}
      </Typography>
      {chapo && <Chapo>{chapo}</Chapo>}
    </Box>
  )
}

export function Chapo({ children }: { children: ReactNode }) {
  return (
    <Typography component="p" color="text.secondary" sx={{ fontSize: '1.2rem', maxWidth: '68ch' }}>
      {children}
    </Typography>
  )
}

export interface Miette {
  libelle: string
  href?: string
}

export function FilAriane({ miettes }: { miettes: Miette[] }) {
  return (
    <Breadcrumbs aria-label="Fil d'Ariane" separator="/" sx={{ mb: 3, fontSize: '0.92rem', color: 'text.secondary' }}>
      {miettes.map((m) =>
        m.href ? (
          <Link key={m.libelle} href={m.href}>
            {m.libelle}
          </Link>
        ) : (
          <Typography key={m.libelle} component="span" aria-current="page" sx={{ fontSize: 'inherit', color: 'text.primary' }}>
            {m.libelle}
          </Typography>
        ),
      )}
    </Breadcrumbs>
  )
}

/** Grille responsive de cartes (liste sémantique). */
export function Grille({ children, min = '19rem', label }: { children: ReactNode; min?: string; label?: string }) {
  return (
    <Box
      component="ul"
      aria-label={label}
      sx={{
        listStyle: 'none',
        p: 0,
        m: 0,
        display: 'grid',
        gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${min}), 1fr))`,
        gap: 2,
      }}
    >
      {children}
    </Box>
  )
}

/** Style « carte cliquable » : tout le cadre est cliquable, mais un seul lien dans le DOM. */
export const lienEtire = {
  color: 'text.primary',
  textDecoration: 'none',
  '&::after': { content: '""', position: 'absolute', inset: 0, borderRadius: '6px' },
  '&:focus-visible': { outline: 'none' },
} as const

export function styleCarte(bordure: string, accent: string, pointilles = false) {
  return {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: 0.5,
    bgcolor: 'background.paper',
    border: `1px ${pointilles ? 'dashed' : 'solid'} ${bordure}`,
    borderRadius: '6px',
    p: 2.5,
    minWidth: 0,
    '&:hover': { borderColor: accent },
    '&:focus-within': { outline: '3px solid', outlineColor: 'var(--focus-couleur)', outlineOffset: '3px' },
  } as const
}

export function Mono({ children, sx }: { children: ReactNode; sx?: SxProps<Theme> }) {
  return (
    <Box component="span" sx={[{ fontFamily: POLICE_MONO }, ...(Array.isArray(sx) ? sx : [sx])]}>
      {children}
    </Box>
  )
}
