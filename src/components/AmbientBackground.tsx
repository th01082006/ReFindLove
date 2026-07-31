import { useMemo } from 'react'

type Particle = {
  left: string
  top?: string
  size: string
  delay: string
  duration: string
  opacity?: number
}

const seededNumber = (seed: number) => {
  const value = Math.sin(seed * 999) * 10000
  return value - Math.floor(value)
}

export function AmbientBackground() {
  const stars = useMemo<Particle[]>(
    () =>
      Array.from({ length: 75 }, (_, index) => ({
        left: `${seededNumber(index + 1) * 100}%`,
        top: `${seededNumber(index + 101) * 100}%`,
        size: `${1 + seededNumber(index + 201) * 2.2}px`,
        delay: `${seededNumber(index + 301) * 4}s`,
        duration: `${2.5 + seededNumber(index + 401) * 4}s`,
        opacity: 0.25 + seededNumber(index + 501) * 0.75,
      })),
    [],
  )

  const hearts = useMemo<Particle[]>(
    () =>
      Array.from({ length: 14 }, (_, index) => ({
        left: `${seededNumber(index + 601) * 100}%`,
        size: `${10 + seededNumber(index + 701) * 16}px`,
        delay: `${seededNumber(index + 801) * -14}s`,
        duration: `${12 + seededNumber(index + 901) * 13}s`,
        opacity: 0.12 + seededNumber(index + 1001) * 0.2,
      })),
    [],
  )

  return (
    <div className="ambient" aria-hidden="true">
      <div className="nebula nebula-one" />
      <div className="nebula nebula-two" />
      {stars.map((star, index) => (
        <span
          className="star"
          key={`star-${index}`}
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            animationDelay: star.delay,
            animationDuration: star.duration,
            opacity: star.opacity,
          }}
        />
      ))}
      {hearts.map((heart, index) => (
        <span
          className="floating-heart"
          key={`heart-${index}`}
          style={{
            left: heart.left,
            width: heart.size,
            height: heart.size,
            animationDelay: heart.delay,
            animationDuration: heart.duration,
            opacity: heart.opacity,
          }}
        />
      ))}
    </div>
  )
}
