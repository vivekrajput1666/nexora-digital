import { useCallback } from 'react'
import type { PointerEvent } from 'react'

export function usePointerTilt<T extends HTMLElement>() {
  const onPointerMove = useCallback((event: PointerEvent<T>) => {
    if (event.pointerType === 'touch') return

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.setProperty('--tilt-x', `${y * -7}deg`)
    event.currentTarget.style.setProperty('--tilt-y', `${x * 7}deg`)
  }, [])

  const onPointerLeave = useCallback((event: PointerEvent<T>) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg')
    event.currentTarget.style.setProperty('--tilt-y', '0deg')
  }, [])

  return { onPointerMove, onPointerLeave }
}
