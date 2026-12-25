import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'
import styles from './Button.module.css'

type Look = 'primary' | 'outline' | 'quiet'

const classFor = (look: Look, extra?: string) =>
  [styles.button, look !== 'outline' && styles[look], extra].filter(Boolean).join(' ')

export function Button({
  look = 'outline',
  className,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { look?: Look }) {
  return <button type="button" className={classFor(look, className)} {...rest} />
}

export function ButtonLink({
  look = 'outline',
  className,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { look?: Look; href: string }) {
  return (
    <a className={classFor(look, className)} {...rest}>
      {children}
    </a>
  )
}
