import { useEffect, useRef, useState } from 'react'
import { AmbientBackground } from './components/AmbientBackground'
import { FinalScreen } from './components/FinalScreen'
import { IntroScreen } from './components/IntroScreen'
import { MusicControl } from './components/MusicControl'
import { QuizScreen } from './components/QuizScreen'

type Screen = 'intro' | 'quiz' | 'letter'

function App() {
  const [screen, setScreen] = useState<Screen>('intro')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const [musicError, setMusicError] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = 0.34

    const tryAutoplay = async () => {
      try {
        await audio.play()
        setIsMusicPlaying(true)
      } catch {
        // Trình duyệt chặn autoplay là hành vi bình thường.
      }
    }
    void tryAutoplay()
  }, [])

  const changeScreen = (nextScreen: Screen) => {
    setIsTransitioning(true)
    window.setTimeout(() => {
      setScreen(nextScreen)
      window.scrollTo({ top: 0, behavior: 'auto' })
      window.setTimeout(() => setIsTransitioning(false), 80)
    }, 420)
  }

  const startJourney = () => {
    const audio = audioRef.current
    if (audio && !isMusicPlaying && !musicError) {
      void audio
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => undefined)
    }
    changeScreen('quiz')
  }

  const toggleMusic = async () => {
    const audio = audioRef.current
    if (!audio || musicError) return

    if (isMusicPlaying) {
      audio.pause()
      setIsMusicPlaying(false)
      return
    }

    try {
      await audio.play()
      setIsMusicPlaying(true)
    } catch {
      setMusicError(true)
    }
  }

  return (
    <div className="app-shell">
      <AmbientBackground />
      <audio
        ref={audioRef}
        src="/music/love-song.mp3"
        loop
        preload="auto"
        onError={() => {
          setMusicError(true)
          setIsMusicPlaying(false)
        }}
      />
      <MusicControl
        isPlaying={isMusicPlaying}
        hasError={musicError}
        onToggle={toggleMusic}
      />

      <div className={`screen-transition ${isTransitioning ? 'is-leaving' : ''}`}>
        {screen === 'intro' && <IntroScreen onVerify={startJourney} />}
        {screen === 'quiz' && <QuizScreen onComplete={() => changeScreen('letter')} />}
        {screen === 'letter' && <FinalScreen />}
      </div>
    </div>
  )
}

export default App
