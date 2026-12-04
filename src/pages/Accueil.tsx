import { Box, Button, Link, Stack, Typography } from '@mui/material'
import { useTheme } from '@mui/material/styles'
import { CarteOeuvre } from '../composants/CarteOeuvre'
import { Chapo, Grille, Surtitre, usePage } from '../composants/communs'
import { CarteSalle } from '../composants/CarteSalle'
import { ANNEE_PRESENT, oeuvres, parAnnee, salles } from '../donnees/outils'
import { POLICE_MONO, POLICE_TEXTE } from '../theme/theme'

const DECENNIES: [number, number][] = [
  [2006, 2015],
  [2016, 2025],
  [2026, 2035],
  [2036, 2046],
]

function EnteteSection({ id, titre, lien }: { id: string; titre: string; lien?: { href: string; texte: string } }) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.5rem 1rem', mb: 2.5 }}>
      <Typography variant="h2" id={id} sx={{ m: 0 }}>
        {titre}
      </Typography>
      {lien && <Link href={lien.href}>{lien.texte}</Link>}
    </Box>
  )
}

export default function Accueil() {
  const { musee } = useTheme()
  const refTitre = usePage('Musée des réussites 2006–2046')
  const futur = oeuvres.filter((o) => o.statut === 'imagine').sort(parAnnee).slice(0, 3)

  const chiffres = [
    { valeur: oeuvres.length, libelle: 'pièces exposées' },
    { valeur: salles.length, libelle: 'salles thématiques' },
    { valeur: '0 €', libelle: 'entrée' },
  ]

  return (
    <>
      <Box component="section" aria-labelledby="titre-accueil" sx={{ pt: 4, pb: 2 }}>
        <Box
          component="p"
          sx={{ fontFamily: POLICE_MONO, fontWeight: 600, color: musee.accent, fontSize: 'clamp(1.1rem, 0.8rem + 1.6vw, 1.6rem)', display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}
        >
          <span>2006</span>
          <Box
            component="span"
            aria-hidden="true"
            sx={{ flex: 1, maxWidth: '16rem', height: '2px', background: `linear-gradient(90deg, ${musee.reel} 0 50%, ${musee.futur} 50% 100%)` }}
          />
          <span>2046</span>
        </Box>
        <Typography variant="h1" id="titre-accueil" ref={refTitre} tabIndex={-1} sx={{ fontSize: 'clamp(2.4rem, 1.4rem + 5vw, 5rem)', maxWidth: '16ch', mb: 3 }}>
          Le musée des{' '}
          <Box component="em" sx={{ fontStyle: 'normal', color: musee.accent }}>
            réussites
          </Box>{' '}
          de l'Humanité
        </Typography>
        <Chapo>
          Nous revenons de 2046. Avant que nos souvenirs du futur ne s'effacent, nous avons rassemblé ici quarante ans d'inventions, de découvertes et
          d'aventures humaines. Certaines ont déjà eu lieu. D'autres restent à construire, peut-être par vous.
        </Chapo>
        <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1.5, mt: 3 }}>
          <Button variant="contained" href="/collection">
            Explorer la collection
          </Button>
          <Button variant="outlined" href="/dedale" sx={{ color: musee.accent, borderColor: musee.accent, bgcolor: 'transparent' }}>
            Jouer au Dédale des souvenirs
          </Button>
        </Stack>
        <Box component="dl" sx={{ display: 'flex', flexWrap: 'wrap', gap: '1rem 2.5rem', mt: 5, mb: 0 }}>
          {chiffres.map((c) => (
            <Box key={c.libelle} sx={{ display: 'flex', flexDirection: 'column' }}>
              <Box component="dt" sx={{ order: 2, color: 'text.secondary', fontSize: '0.95rem' }}>
                {c.libelle}
              </Box>
              <Box component="dd" sx={{ order: 1, m: 0, fontFamily: POLICE_MONO, fontSize: '2rem', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                {c.valeur}
              </Box>
            </Box>
          ))}
        </Box>
      </Box>

      <Box component="section" aria-labelledby="titre-salles" sx={{ mt: 8 }}>
        <EnteteSection id="titre-salles" titre="Les salles" lien={{ href: '/salles', texte: 'Plan du musée' }} />
        <Grille min="17rem">
          {salles.map((s) => (
            <CarteSalle key={s.id} salle={s} niveau="h3" />
          ))}
        </Grille>
      </Box>

      <Box
        component="section"
        aria-labelledby="titre-dedale"
        sx={{
          mt: 8,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) auto' },
          gap: '1rem 2rem',
          alignItems: 'center',
          border: `1px solid ${musee.accent}`,
          borderRadius: '6px',
          p: 'clamp(1.25rem, 3vw, 2rem)',
          bgcolor: 'background.paper',
        }}
      >
        <div>
          <Surtitre>Attraction · 2 minutes 30</Surtitre>
          <Typography variant="h2" id="titre-dedale">
            Le Dédale des souvenirs
          </Typography>
          <Typography sx={{ maxWidth: '68ch', m: 0 }}>
            Les réserves du musée sont devenues un labyrinthe. Franchissez un maximum de portes, chacune cache un effet surprise, et trouvez la sortie avant
            la fin du chrono.
          </Typography>
        </div>
        <Button variant="contained" href="/dedale" sx={{ justifySelf: 'start' }}>
          Jouer
        </Button>
      </Box>

      <Box
        component="section"
        aria-labelledby="titre-expo"
        sx={{ mt: 8, bgcolor: 'background.paper', border: `1px dashed ${musee.futur}`, borderRadius: '6px', p: 'clamp(1.25rem, 3vw, 2rem)' }}
      >
        <Surtitre>Exposition éphémère · jusqu'au lever du soleil</Surtitre>
        <Typography variant="h2" id="titre-expo">
          Souvenirs du futur
        </Typography>
        <Typography sx={{ maxWidth: '68ch', mb: 3 }}>
          Ces pièces viennent de notre voyage en 2046. Elles n'ont pas encore été inventées. Visitez-les vite, avant qu'elles ne s'effacent de nos mémoires.
        </Typography>
        <Grille>
          {futur.map((o) => (
            <CarteOeuvre key={o.id} oeuvre={o} niveau="h3" surFond />
          ))}
        </Grille>
        <Button variant="outlined" href="/collection?statut=imagine" sx={{ mt: 3, color: musee.accent, borderColor: musee.accent, bgcolor: 'transparent' }}>
          Voir tous les souvenirs du futur
        </Button>
      </Box>

      <Box component="section" aria-labelledby="titre-frise" sx={{ mt: 8 }}>
        <EnteteSection id="titre-frise" titre="Quarante ans en un coup d'œil" lien={{ href: '/collection', texte: 'Toute la collection' }} />
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 15rem), 1fr))', gap: 3 }}>
          {DECENNIES.map(([debut, fin]) => {
            const items = oeuvres.filter((o) => o.annee >= debut && o.annee <= fin).sort(parAnnee)
            const estFutur = debut >= ANNEE_PRESENT
            return (
              <Box
                component="section"
                key={debut}
                aria-labelledby={`frise-${debut}`}
                sx={{ borderTop: `3px ${estFutur ? 'dashed' : 'solid'} ${estFutur ? musee.futur : musee.reel}`, pt: 1.5, minWidth: 0 }}
              >
                <Typography variant="h3" id={`frise-${debut}`} sx={{ fontFamily: POLICE_MONO, fontSize: '1rem', display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'baseline' }}>
                  {debut}–{fin}
                  {estFutur && (
                    <Box component="span" sx={{ fontFamily: POLICE_TEXTE, fontWeight: 400, color: musee.futur, fontSize: '0.85rem' }}>
                      souvenirs du futur
                    </Box>
                  )}
                </Typography>
                <Box component="ol" sx={{ listStyle: 'none', p: 0 }}>
                  {items.map((o) => (
                    <Box
                      component="li"
                      key={o.id}
                      sx={{ display: 'grid', gridTemplateColumns: '3.2rem 1fr', gap: 1, py: 0.75, borderBottom: 1, borderColor: 'divider' }}
                    >
                      <Box component="span" sx={{ fontFamily: POLICE_MONO, color: 'text.secondary', fontVariantNumeric: 'tabular-nums' }}>
                        {o.annee}
                      </Box>
                      <Link href={`/pieces/${o.id}`} sx={{ color: 'text.primary' }}>
                        {o.titre}
                      </Link>
                    </Box>
                  ))}
                </Box>
              </Box>
            )
          })}
        </Box>
      </Box>
    </>
  )
}
