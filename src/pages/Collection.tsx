import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Box, TextField, Typography } from '@mui/material'
import { CarteOeuvre } from '../composants/CarteOeuvre'
import { Grille, TitrePage, usePage } from '../composants/communs'
import { normaliser, oeuvres, parAnnee, pluriel, salles } from '../donnees/outils'

/**
 * /collection : recherche plein texte et filtres.
 * Les critères sont gardés dans l'adresse (?q=…&salle=…&statut=…) : on peut partager une recherche.
 */
export default function Collection() {
  const refTitre = usePage('La collection')
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const salle = params.get('salle') ?? ''
  const statut = params.get('statut') ?? ''

  function changer(cle: string, valeur: string) {
    const p = new URLSearchParams(params)
    if (valeur) p.set(cle, valeur)
    else p.delete(cle)
    setParams(p, { replace: true })
  }

  const resultats = useMemo(() => {
    const nq = normaliser(q.trim())
    return oeuvres
      .filter((o) => {
        if (salle && o.salle !== salle) return false
        if (statut && o.statut !== statut) return false
        if (nq && !normaliser([o.titre, o.resume, o.auteurs, String(o.annee)].join(' ')).includes(nq)) return false
        return true
      })
      .sort(parAnnee)
  }, [q, salle, statut])

  const natif = { select: { native: true }, inputLabel: { shrink: true } } as const

  return (
    <>
      <TitrePage refTitre={refTitre} surtitre="Toutes les pièces" titre="La collection" chapo="Cherchez une invention, une découverte, une année ou une personne." />
      <Box
        component="form"
        role="search"
        aria-label="Rechercher dans la collection"
        onSubmit={(e) => e.preventDefault()}
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 14rem), 1fr))',
          gap: 2,
          bgcolor: 'background.paper',
          border: 1,
          borderColor: 'divider',
          borderRadius: '6px',
          p: 2.5,
          pt: 3.5,
          mb: 2.5,
        }}
      >
        <TextField
          id="recherche"
          label="Rechercher"
          type="search"
          value={q}
          onChange={(e) => changer('q', e.target.value)}
          placeholder="Ex. : vaccin, 2015, Lune"
          autoComplete="off"
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField id="filtre-salle" select label="Salle" value={salle} onChange={(e) => changer('salle', e.target.value)} slotProps={natif}>
          <option value="">Toutes les salles</option>
          {salles.map((s) => (
            <option key={s.id} value={s.id}>
              {s.nom}
            </option>
          ))}
        </TextField>
        <TextField id="filtre-statut" select label="Type de pièce" value={statut} onChange={(e) => changer('statut', e.target.value)} slotProps={natif}>
          <option value="">Toutes</option>
          <option value="reel">Faits réels (2006–2026)</option>
          <option value="imagine">Souvenirs du futur (2027–2046)</option>
        </TextField>
      </Box>
      <Typography role="status" color="text.secondary" sx={{ fontSize: '0.95rem', mb: 2 }}>
        {resultats.length === 0
          ? 'Aucune pièce ne correspond. Essayez un autre mot ou retirez un filtre.'
          : pluriel(resultats.length, 'pièce trouvée', 'pièces trouvées')}
      </Typography>
      <Grille>
        {resultats.map((o) => (
          <CarteOeuvre key={o.id} oeuvre={o} niveau="h2" />
        ))}
      </Grille>
    </>
  )
}
