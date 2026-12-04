/*
 * Thème MUI du musée.
 * Concept : un musée de nuit. Fond bleu nuit, lumière ambrée de vitrine,
 * cartels de musée (n° d'inventaire en police mono).
 * Le thème sombre est le thème par défaut ; le thème clair s'applique selon
 * l'appareil.
 * Toutes les couleurs sont ici (contrastes AA vérifiés dans les deux thèmes).
 */
import { createTheme, type Theme } from '@mui/material/styles'
import { LienRouteur } from '../composants/LienRouteur'

export interface CouleursMusee {
  fond: string
  surface: string
  surface2: string
  texte: string
  texteDoux: string
  accent: string
  surAccent: string
  futur: string
  reel: string
  trait: string
  mur: string
  focus: string
}

declare module '@mui/material/styles' {
  interface Theme {
    musee: CouleursMusee
  }
  interface ThemeOptions {
    musee?: CouleursMusee
  }
}

export const SOMBRE: CouleursMusee = {
  fond: '#0d1027',
  surface: '#161a3b',
  surface2: '#1f2450',
  texte: '#eef0fb',
  texteDoux: '#b9bde0',
  accent: '#ffc65c', // lumière de vitrine
  surAccent: '#1b1300',
  futur: '#8fd3ff', // souvenirs du futur
  reel: '#ffc65c',
  trait: '#343a72',
  mur: '#6670c4', // murs du Dédale
  focus: '#ffffff',
}

export const CLAIR: CouleursMusee = {
  fond: '#f5f4fa',
  surface: '#ffffff',
  surface2: '#ebeaf5',
  texte: '#15173a',
  texteDoux: '#4a4e78',
  accent: '#8a4b00',
  surAccent: '#ffffff',
  futur: '#00598a',
  reel: '#8a4b00',
  trait: '#d3d4e8',
  mur: '#6b6f9c',
  focus: '#15173a',
}

export const POLICE_TITRE = '"Bricolage Grotesque", "Segoe UI", system-ui, sans-serif'
export const POLICE_TEXTE = '"Atkinson Hyperlegible", "Segoe UI", system-ui, -apple-system, sans-serif'
export const POLICE_MONO = '"IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace'

export function creerTheme(mode: 'dark' | 'light'): Theme {
  const c = mode === 'dark' ? SOMBRE : CLAIR
  const titre = { fontFamily: POLICE_TITRE, lineHeight: 1.15, textWrap: 'balance' as const }

  return createTheme({
    musee: c,
    palette: {
      mode,
      primary: { main: c.accent, contrastText: c.surAccent },
      secondary: { main: c.futur, contrastText: c.fond },
      background: { default: c.fond, paper: c.surface },
      text: { primary: c.texte, secondary: c.texteDoux },
      divider: c.trait,
    },
    shape: { borderRadius: 6 },
    typography: {
      fontFamily: POLICE_TEXTE,
      h1: { ...titre, fontWeight: 800, fontSize: 'clamp(2rem, 1.4rem + 3vw, 3.4rem)', letterSpacing: '-0.01em', marginBottom: '0.5em' },
      h2: { ...titre, fontWeight: 700, fontSize: 'clamp(1.35rem, 1.1rem + 1vw, 1.8rem)', marginBottom: '0.5em' },
      h3: { ...titre, fontWeight: 700, fontSize: '1.2rem', marginBottom: '0.5em' },
      h4: { ...titre, fontWeight: 700, fontSize: '1.1rem' },
      body1: { fontSize: '1.0625rem', lineHeight: 1.6 },
      body2: { fontSize: '0.95rem', lineHeight: 1.55 },
      button: { textTransform: 'none', fontWeight: 700, fontSize: '1rem' },
      overline: { fontFamily: POLICE_MONO, fontSize: '0.82rem', letterSpacing: '0.08em', lineHeight: 1.5 },
    },
    components: {
      MuiLink: {
        defaultProps: { component: LienRouteur, color: 'primary' },
        styleOverrides: {
          root: { textUnderlineOffset: '0.18em', textDecorationThickness: '1px', '&:hover': { textDecorationThickness: '2px' } },
        },
      },
      MuiButtonBase: {
        // Pas d'effet d'onde : le focus est signalé par un cadre bien visible (voir le style global).
        defaultProps: { LinkComponent: LienRouteur, disableRipple: true },
      },
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { minHeight: 44, paddingInline: '1.1rem' },
          outlined: { borderColor: c.trait, color: c.texte, backgroundColor: c.surface2, '&:hover': { borderColor: c.texteDoux, backgroundColor: c.surface2 } },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            minHeight: 44,
            textTransform: 'none',
            fontWeight: 400,
            fontSize: '1rem',
            color: c.texte,
            borderColor: c.trait,
            backgroundColor: c.surface2,
            '&.Mui-selected, &.Mui-selected:hover': { backgroundColor: c.accent, color: c.surAccent, fontWeight: 700 },
          },
        },
      },
      MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
      MuiOutlinedInput: {
        styleOverrides: {
          root: { backgroundColor: c.fond, minHeight: 44, '& .MuiOutlinedInput-notchedOutline': { borderColor: c.texteDoux } },
        },
      },
      MuiFormLabel: { styleOverrides: { root: { color: c.texte, fontWeight: 700, '&.Mui-focused': { color: c.texte } } } },
      MuiTableCell: { styleOverrides: { root: { borderColor: c.trait, whiteSpace: 'nowrap' } } },
      MuiCssBaseline: {
        styleOverrides: {
          ':root': { '--focus-couleur': c.focus },
          '.sr-only': {
            position: 'absolute !important',
            width: 1,
            height: 1,
            padding: 0,
            margin: -1,
            overflow: 'hidden',
            clip: 'rect(0 0 0 0)',
            whiteSpace: 'nowrap',
            border: 0,
          },
          'ul, ol': { margin: 0 },
          p: { marginTop: 0 },
          kbd: {
            fontFamily: POLICE_MONO,
            border: `1px solid ${c.trait}`,
            borderBottomWidth: 2,
            borderRadius: 3,
            padding: '0 0.35em',
            fontSize: '0.9em',
            background: c.surface,
          },
          ':focus-visible': { outline: `3px solid ${c.focus}`, outlineOffset: 3, borderRadius: 2 },
          'h1[tabindex="-1"]:focus, h2[tabindex="-1"]:focus, main:focus': { outline: 'none' },
          '@media (prefers-reduced-motion: reduce)': {
            '*, *::before, *::after': { animation: 'none !important', transition: 'none !important', scrollBehavior: 'auto !important' },
          },
        },
      },
    },
  })
}
