import { useEffect, useState } from 'react'

type IntroScreenProps = {
  onVerify: () => void
}

const greeting =
  'Xin Chào, người tôi yêu. Để chắc chắn bạn là người đó xin vui lòng xác minh.'

export function IntroScreen({ onVerify }: IntroScreenProps) {
  const [visibleText, setVisibleText] = useState('')
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    let index = 0
    const timer = window.setInterval(() => {
      index += 1
      setVisibleText(greeting.slice(0, index))
      if (index >= greeting.length) {
        window.clearInterval(timer)
        window.setTimeout(() => setIsComplete(true), 350)
      }
    }, 45)

    return () => window.clearInterval(timer)
  }, [])

  return (
    <main className="screen intro-screen">
      <section className="intro-content" aria-labelledby="intro-title">
        <span className="eyebrow">✦ Một tín hiệu từ vũ trụ ✦</span>
        <div className="planet-heart" aria-hidden="true">
          <div className="orbit">
            <span />
          </div>
          <span className="planet-symbol">♥</span>
        </div>
        <h1 id="intro-title" className="typewriter-text">
          {visibleText}
          {!isComplete && <span className="cursor" aria-hidden="true" />}
        </h1>
        <p className="intro-hint">Có một điều bé xíu đang chờ em ở phía sau...</p>
        <button
          type="button"
          className={`primary-button verify-button ${isComplete ? 'is-visible' : ''}`}
          onClick={onVerify}
          tabIndex={isComplete ? 0 : -1}
          aria-hidden={!isComplete}
        >
          <span>Xác minh</span>
          <span aria-hidden="true">→</span>
        </button>
      </section>
    </main>
  )
}
