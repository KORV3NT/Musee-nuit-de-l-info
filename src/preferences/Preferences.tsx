/*
 * Thème du site : sombre par défaut, clair si l'appareil le demande.
 */
import { useEffect, useMemo, type ReactNode } from 'react'
import { CssBaseline, ThemeProvider, useMediaQuery } from '@mui/material'
import { creerTheme } from '../theme/theme'

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const appareilClair = useMediaQuery('(prefers-color-scheme: light)', { noSsr: true })
  const mode: 'dark' | 'light' = appareilClair ? 'light' : 'dark'
  const muiTheme = useMemo(() => creerTheme(mode), [mode])

  useEffect(() => {
    document.documentElement.style.colorScheme = mode
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', muiTheme.musee.fond)
  }, [mode, muiTheme])

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
