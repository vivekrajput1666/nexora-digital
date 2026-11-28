import type { ReactNode } from 'react'
import { usePointerTilt } from './usePointerTilt'

type TiltCardProps = {
  children: ReactNode
  className: string
}

export function TiltCard({ children, className }: TiltCardProps) {
  const tilt = usePointerTilt<HTMLElement>()

  return (
    <article {...tilt} className={className}>
      {children}
    </article>
  )
}
