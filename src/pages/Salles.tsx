import { useState } from 'react'
import { useParams } from 'react-router-dom'
import { Box, ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'
import { CarteOeuvre } from '../composants/CarteOeuvre'
import { CarteSalle } from '../composants/CarteSalle'
import { FilAriane, Grille, TitrePage, usePage } from '../composants/communs'
import { oeuvresDeLaSalle, pluriel, salleParId, salles } from '../donnees/outils'
import type { Salle } from '../donnees/types'
import Introuvable from './Introuvable'

/** /salles : le plan du musée. */
export function PlanSalles() {
  const refTitre = usePage('Les salles')
  return (
    <>
      <TitrePage refTitre={refTitre} surtitre="Plan du musée" titre="Les salles thématiques" chapo="Cinq salles, sur trois niveaux. Choisissez par où commencer." />
      <Grille min="17rem">
        {salles.map((s) => (
          <CarteSalle key={s.id} salle={s} niveau="h2" longue />
        ))}
      </Grille>
    </>
  )
}

type Filtre = 'tout' | 'reel' | 'imagine'

function VueSalle({ salle: s }: { salle: Salle }) {
  const refTitre = usePage(s.nom)
  const [filtre, setFiltre] = useState<Filtre>('tout')
  const toutes = oeuvresDeLaSalle(s.id)
  const affichees = toutes.filter((o) => filtre === 'tout' || o.statut === filtre)

  return (
    <>
      <FilAriane miettes={[{ libelle: 'Accueil', href: '/' }, { libelle: 'Salles', href: '/salles' }, { libelle: s.nom }]} />
      <TitrePage refTitre={refTitre} surtitre={s.etage} titre={s.nom} chapo={s.description} />
      <ToggleButtonGroup
        value={filtre}
        exclusive
        onChange={(_, f: Filtre | null) => f && setFiltre(f)}
        aria-label="Filtrer les pièces"
        sx={{ mb: 1.5, flexWrap: 'wrap' }}
      >
        <ToggleButton value="tout">Tout</ToggleButton>
        <ToggleButton value="reel">Faits réels</ToggleButton>
        <ToggleButton value="imagine">Souvenirs du futur</ToggleButton>
      </ToggleButtonGroup>
      <Typography color="text.secondary" aria-live="polite" sx={{ fontSize: '0.95rem', mb: 2 }}>
        {pluriel(affichees.length, 'pièce affichée', 'pièces affichées')}
      </Typography>
      <Grille>
        {affichees.map((o) => (
          <CarteOeuvre key={o.id} oeuvre={o} niveau="h2" />
        ))}
      </Grille>
      {affichees.length === 0 && <Box sx={{ color: 'text.secondary' }}>Aucune pièce de ce type dans cette salle.</Box>}
    </>
  )
}

/** /salles/:id : une salle avec ses filtres. */
export function PageSalle() {
  const { id } = useParams()
  const s = salleParId(id)
  if (!s) return <Introuvable />
  // La clé réinitialise le filtre quand on change de salle.
  return <VueSalle key={s.id} salle={s} />
}
