import { useEffect, useState } from 'react'

type IntroScreenProps = {
  onVerify: () => void
}

const introMessages = [
  { text: 'Gửi em, Người tôi thương yêu nhất', holdDuration: 2000 },
  { text: 'Bức thư này anh viết gửi tặng đến em', holdDuration: 2000 },
  {
    text: 'là lời yêu thương từ tận đáy lòng anh muốn dành tặng cho em, chỉ riêng mình em thôi',
    holdDuration: 2600,
  },
  {
    text: 'Vì thế chỉ có mỗi em, người mà anh thương nhất trên đời mới có thể đọc được bức thư này',
    holdDuration: null,
  },
] as const

type MessagePhase = 'hidden' | 'entering' | 'visible' | 'exiting'

const TEXT_TRANSITION_DURATION = 700
const BETWEEN_MESSAGES_DELAY = 180

export function IntroScreen({ onVerify }: IntroScreenProps) {
  const [messageIndex, setMessageIndex] = useState(0)
  const [messagePhase, setMessagePhase] = useState<MessagePhase>('hidden')
  const [isComplete, setIsComplete] = useState(false)

  useEffect(() => {
    let isCancelled = false
    const timers = new Set<number>()

    const wait = (duration: number) =>
      new Promise<void>((resolve) => {
        const timer = window.setTimeout(() => {
          timers.delete(timer)
          resolve()
        }, duration)
        timers.add(timer)
      })

    const playIntro = async () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setMessageIndex(introMessages.length - 1)
        setMessagePhase('visible')
        setIsComplete(true)
        return
      }

      for (let index = 0; index < introMessages.length; index += 1) {
        setMessageIndex(index)
        setMessagePhase('entering')
        await wait(TEXT_TRANSITION_DURATION)
        if (isCancelled) return

        setMessagePhase('visible')
        const { holdDuration } = introMessages[index]

        if (holdDuration === null) {
          setIsComplete(true)
          return
        }

        await wait(holdDuration)
        if (isCancelled) return

        setMessagePhase('exiting')
        await wait(TEXT_TRANSITION_DURATION)
        if (isCancelled) return

        setMessagePhase('hidden')
        await wait(BETWEEN_MESSAGES_DELAY)
        if (isCancelled) return
      }
    }

    void playIntro()

    return () => {
      isCancelled = true
      timers.forEach((timer) => window.clearTimeout(timer))
      timers.clear()
    }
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
        <h1
          id="intro-title"
          className={`typewriter-text intro-message is-${messagePhase}`}
          aria-live="polite"
          aria-atomic="true"
        >
          {introMessages[messageIndex].text}
        </h1>
        <p className="intro-hint">Anh Hy Vọng Người Trước Màn Hình Là Em</p>
        <button
          type="button"
          className={`primary-button verify-button ${isComplete ? 'is-visible' : ''}`}
          onClick={onVerify}
          disabled={!isComplete}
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
