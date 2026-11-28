import { useRef } from 'react'
import type { PointerEvent } from 'react'

export function InteractiveOrb() {
  const sceneRef = useRef<HTMLDivElement>(null)

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return

    const bounds = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - bounds.left) / bounds.width - 0.5
    const y = (event.clientY - bounds.top) / bounds.height - 0.5
    event.currentTarget.style.setProperty('--scene-tilt-x', `${y * -9}deg`)
    event.currentTarget.style.setProperty('--scene-tilt-y', `${x * 11}deg`)
  }

  const resetPointer = () => {
    sceneRef.current?.style.setProperty('--scene-tilt-x', '0deg')
    sceneRef.current?.style.setProperty('--scene-tilt-y', '0deg')
  }

  return (
    <div
      ref={sceneRef}
      className="digital-orb-scene"
      role="img"
      aria-label="A luminous digital sphere rotating within animated orbital rings"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <span className="orb-status"><span /> DIGITAL STUDIO / 001</span>
      <div className="orb-aura" />
      <div className="orb-ring orb-ring-one" />
      <div className="orb-ring orb-ring-two" />
      <div className="orb-ring orb-ring-three" />
      <div className="orb-core-wrap">
        <div className="orb-core">
          <span className="orb-core-glint" />
          <span className="orb-core-grid" />
        </div>
      </div>
      <span className="orb-particle orb-particle-one" />
      <span className="orb-particle orb-particle-two" />
      <span className="orb-particle orb-particle-three" />
      <div className="orb-caption">
        <span className="orb-caption-line" />
        <span>Ideas, made tangible.</span>
      </div>
    </div>
  )
}
