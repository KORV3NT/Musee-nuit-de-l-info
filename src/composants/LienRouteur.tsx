import { forwardRef } from 'react'
import { Link as RouterLink, type LinkProps as RouterLinkProps } from 'react-router-dom'

/**
 * Pont entre les liens MUI et React Router : `href` devient `to`.
 * Les liens externes (http…, mailto:) restent des liens classiques.
 */
export const LienRouteur = forwardRef<HTMLAnchorElement, Omit<RouterLinkProps, 'to'> & { href?: RouterLinkProps['to'] }>(
  function LienRouteur({ href = '/', ...props }, ref) {
    if (typeof href === 'string' && /^(https?:|mailto:|#)/.test(href)) {
      return <a ref={ref} href={href} {...props} />
    }
    return <RouterLink ref={ref} to={href} {...props} />
  },
)
