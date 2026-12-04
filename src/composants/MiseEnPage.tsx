/*
 * Gabarit commun : lien d'évitement, en-tête avec navigation, contenu principal, pied de page.
 */
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Box, Container, Link, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { POLICE_MONO, POLICE_TITRE } from '../theme/theme'
import { BadgeStatut } from './communs'

const PAGES = [
  { href: '/', nom: 'Accueil' },
  { href: '/salles', nom: 'Salles' },
  { href: '/collection', nom: 'Collection' },
  { href: '/dedale', nom: 'Le Dédale' },
]

function LienEvitement() {
  const { musee } = useTheme()
  return (
    <Box
      component="a"
      href="#contenu"
      onClick={(e: React.MouseEvent) => {
        e.preventDefault()
        document.getElementById('contenu')?.focus()
      }}
      sx={{
        position: 'absolute',
        left: '1rem',
        top: '-100px',
        zIndex: 2000,
        bgcolor: musee.accent,
        color: musee.surAccent,
        px: 2,
        py: 1,
        fontWeight: 700,
        borderRadius: '6px',
        '&:focus': { top: '1rem' },
      }}
    >
      Aller au contenu
    </Box>
  )
}

function Navigation() {
  const { musee } = useTheme()
  const { pathname } = useLocation()
  return (
    <Box component="nav" aria-label="Navigation principale">
      <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: '0.25rem 1.1rem' }}>
        {PAGES.map((p) => {
          // Une fiche fait partie de la collection.
          const courant = p.href === '/collection' && pathname.startsWith('/pieces/')
          return (
            <li key={p.href}>
              <Box
                component={NavLink}
                to={p.href}
                end={p.href === '/'}
                aria-current={courant ? 'page' : undefined}
                sx={{
                  color: musee.texte,
                  textDecoration: 'none',
                  py: '0.35rem',
                  display: 'inline-block',
                  borderBottom: '2px solid transparent',
                  '&:hover': { borderBottomColor: musee.texteDoux },
                  '&[aria-current="page"]': { borderBottomColor: musee.accent, color: musee.accent, fontWeight: 700 },
                }}
              >
                {p.nom}
              </Box>
            </li>
          )
        })}
      </Box>
    </Box>
  )
}

function Entete() {
  const { musee } = useTheme()
  return (
    <Box component="header" sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'background.default' }}>
      <LienEvitement />
      <Container maxWidth="lg" sx={{ py: 1.75, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem 1.5rem' }}>
        <Box
          component={NavLink}
          to="/"
          sx={{ display: 'flex', alignItems: 'center', gap: 1.25, color: musee.texte, textDecoration: 'none', mr: { md: 'auto' }, width: { xs: '100%', md: 'auto' } }}
        >
          <Box
            component="span"
            aria-hidden="true"
            sx={{ fontFamily: POLICE_MONO, fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.08em', border: `2px solid ${musee.accent}`, color: musee.accent, px: 0.75, py: 0.25, borderRadius: '3px' }}
          >
            MRH
          </Box>
          <Box component="span" sx={{ fontFamily: POLICE_TITRE, fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.2 }}>
            Musée des réussites{' '}
            <Box component="span" sx={{ fontFamily: POLICE_MONO, fontWeight: 400, fontSize: '0.85em', color: musee.texteDoux }}>
              2006–2046
            </Box>
          </Box>
        </Box>
        <Navigation />
      </Container>
    </Box>
  )
}

function PiedDePage() {
  return (
    <Box component="footer" sx={{ borderTop: 1, borderColor: 'divider', bgcolor: 'background.paper', color: 'text.secondary', fontSize: '0.95rem' }}>
      <Container maxWidth="lg" sx={{ py: 4, '& p': { mb: 1.5, maxWidth: '68ch' } }}>
        <Typography variant="body2" component="p">
          <Box component="strong" sx={{ color: 'text.primary' }}>
            Musée des réussites de l'Humanité
          </Box>
          , ouvert à toutes et tous, tous les jours, de 2006 à 2046.
        </Typography>
        <Typography variant="body2" component="p">
          Les pièces marquées <BadgeStatut statut="imagine" /> sont imaginées. Les autres sont des faits réels.
        </Typography>
        <Typography variant="body2" component="p">
          Prototype réalisé pendant la Nuit de l'Info 2026. <Link href="/dedale">Jouer au Dédale des souvenirs</Link>
        </Typography>
      </Container>
    </Box>
  )
}

export function MiseEnPage() {
  return (
    <>
      <Entete />
      <Container component="main" id="contenu" tabIndex={-1} maxWidth="lg" sx={{ pt: 4, pb: 8, display: 'block' }}>
        <Outlet />
      </Container>
      <PiedDePage />
    </>
  )
}
