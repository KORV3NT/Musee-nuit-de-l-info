import { lazy, Suspense } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Typography } from '@mui/material'
import { MiseEnPage } from './composants/MiseEnPage'
import Accueil from './pages/Accueil'
import Fiche from './pages/Fiche'
import Introuvable from './pages/Introuvable'
import { PageSalle, PlanSalles } from './pages/Salles'
import Collection from './pages/Collection'

// Le jeu est chargé seulement quand on ouvre sa page.
const Dedale = lazy(() => import('./pages/Dedale'))

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<Typography role="status">Chargement…</Typography>}>
        <Routes>
          <Route element={<MiseEnPage />}>
            <Route index element={<Accueil />} />
            <Route path="salles" element={<PlanSalles />} />
            <Route path="salles/:id" element={<PageSalle />} />
            <Route path="pieces/:id" element={<Fiche />} />
            <Route path="collection" element={<Collection />} />
            <Route path="dedale" element={<Dedale />} />
            <Route path="*" element={<Introuvable />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}
