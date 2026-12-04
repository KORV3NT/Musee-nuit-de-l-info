import { Link } from '@mui/material'
import { TitrePage, usePage } from '../composants/communs'

export default function Introuvable({ quoi = 'Page' }: { quoi?: 'Page' | 'Pièce' }) {
  const titre = `${quoi} introuvable`
  const refTitre = usePage(titre)
  return (
    <TitrePage
      refTitre={refTitre}
      titre={titre}
      chapo={
        <>
          {quoi === 'Pièce' ? "Cette pièce n'existe pas" : "Cette page n'existe pas"}, ou ce souvenir du futur s'est déjà effacé.{' '}
          <Link href="/collection">Parcourir toute la collection</Link>.
        </>
      }
    />
  )
}
