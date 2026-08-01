import { useEffect, useRef, useState, type FormEvent } from 'react'
import confetti from 'canvas-confetti'
import { questions, type ChoiceQuestion, type Question } from '../data/questions'

type QuizScreenProps = {
  onComplete: () => void
}

const MAX_LIVES = 5
const NOTE_CHARACTER_DELAY = 28
const NOTE_FADE_DURATION = 420

function shuffle<T>(items: T[]): T[] {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[randomIndex]] = [result[randomIndex], result[index]]
  }
  return result
}

function shuffleQuestion(question: ChoiceQuestion): ChoiceQuestion {
  const options = question.options.map((text, originalIndex) => ({ text, originalIndex }))
  const shuffledOptions = shuffle(options)

  return {
    ...question,
    options: shuffledOptions.map((option) => option.text),
    correctAnswer: shuffledOptions.findIndex(
      (option) => option.originalIndex === question.correctAnswer,
    ),
  }
}

function createQuiz(): Question[] {
  const choiceQuestions = questions.filter(
    (question): question is ChoiceQuestion => question.type === 'choice',
  )
  const fixedTextQuestions = questions.filter((question) => question.type === 'text')

  return [...shuffle(choiceQuestions).map(shuffleQuestion), ...fixedTextQuestions]
}

function normalizeAnswer(answer: string) {
  return answer.normalize('NFC').trim().replace(/\s+/g, ' ').toLocaleLowerCase('vi-VN')
}

function celebrate() {
  const defaults = {
    spread: 75,
    ticks: 90,
    gravity: 0.75,
    decay: 0.92,
    startVelocity: 28,
    colors: ['#ff4d8d', '#ff8fbd', '#ffffff', '#c084fc'],
  }

  confetti({ ...defaults, particleCount: 45, origin: { x: 0.25, y: 0.55 } })
  confetti({ ...defaults, particleCount: 45, origin: { x: 0.75, y: 0.55 } })
}

export function QuizScreen({ onComplete }: QuizScreenProps) {
  const [quiz, setQuiz] = useState<Question[]>(createQuiz)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [lives, setLives] = useState(MAX_LIVES)
  const [breakingHeart, setBreakingHeart] = useState<number | null>(null)
  const [isGameOver, setIsGameOver] = useState(false)
  const [selectedOption, setSelectedOption] = useState<number | null>(null)
  const [textAnswer, setTextAnswer] = useState('')
  const [isAnswerPending, setIsAnswerPending] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [isNoteRevealed, setIsNoteRevealed] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [shakeCount, setShakeCount] = useState(0)
  const answerTimerRef = useRef<number | null>(null)

  const currentQuestion = quiz[currentIndex]
  const isLastQuestion = currentIndex === quiz.length - 1
  const progress = ((currentIndex + 1) / quiz.length) * 100

  useEffect(() => {
    if (!isCorrect) return
    celebrate()
  }, [isCorrect])

  useEffect(() => {
    if (!isCorrect) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsNoteRevealed(true)
      return
    }

    const characterCount = Array.from(currentQuestion.sweetNote).length
    const revealDuration =
      Math.max(0, characterCount - 1) * NOTE_CHARACTER_DELAY + NOTE_FADE_DURATION
    const timer = window.setTimeout(() => setIsNoteRevealed(true), revealDuration)

    return () => window.clearTimeout(timer)
  }, [currentQuestion.sweetNote, isCorrect])

  useEffect(
    () => () => {
      if (answerTimerRef.current !== null) {
        window.clearTimeout(answerTimerRef.current)
      }
    },
    [],
  )

  const scheduleAnswerUpdate = (callback: () => void, duration: number) => {
    if (answerTimerRef.current !== null) {
      window.clearTimeout(answerTimerRef.current)
    }
    answerTimerRef.current = window.setTimeout(() => {
      answerTimerRef.current = null
      callback()
    }, duration)
  }

  const acceptAnswer = () => {
    setErrorMessage('')
    setIsAnswerPending(true)
    setIsNoteRevealed(false)
    scheduleAnswerUpdate(() => {
      setIsCorrect(true)
      setIsAnswerPending(false)
    }, 260)
  }

  const loseLife = (message: string) => {
    if (lives <= 0 || isGameOver) return

    const nextLives = lives - 1
    setLives(nextLives)
    setBreakingHeart(nextLives)
    setErrorMessage(message)
    setShakeCount((count) => count + 1)

    if (nextLives === 0) {
      setIsGameOver(true)
    }
  }

  const handleAnswer = (optionIndex: number) => {
    if (currentQuestion.type !== 'choice' || isCorrect || selectedOption !== null) return
    setSelectedOption(optionIndex)

    if (optionIndex === currentQuestion.correctAnswer) {
      acceptAnswer()
      return
    }

    loseLife('Sai rồi nha! Thử lại đi nào...')
    scheduleAnswerUpdate(() => setSelectedOption(null), 520)
  }

  const handleTextSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (currentQuestion.type !== 'text' || isCorrect || isAnswerPending) return

    const submittedAnswer = normalizeAnswer(textAnswer)
    if (!submittedAnswer) {
      setErrorMessage('Em nhập câu trả lời trước nha...')
      setShakeCount((count) => count + 1)
      return
    }

    const isAccepted = currentQuestion.correctAnswer.some(
      (answer) => normalizeAnswer(answer) === submittedAnswer,
    )

    if (isAccepted) {
      acceptAnswer()
      return
    }

    loseLife('Chưa đúng rồi nha! Em thử lại nhé...')
  }

  const handleNext = () => {
    if (isLastQuestion) {
      onComplete()
      return
    }
    setCurrentIndex((index) => index + 1)
    setSelectedOption(null)
    setTextAnswer('')
    setIsAnswerPending(false)
    setIsCorrect(false)
    setIsNoteRevealed(false)
    setErrorMessage('')
  }

  const restartQuiz = () => {
    if (answerTimerRef.current !== null) {
      window.clearTimeout(answerTimerRef.current)
      answerTimerRef.current = null
    }

    setQuiz(createQuiz())
    setCurrentIndex(0)
    setLives(MAX_LIVES)
    setBreakingHeart(null)
    setIsGameOver(false)
    setSelectedOption(null)
    setTextAnswer('')
    setIsAnswerPending(false)
    setIsCorrect(false)
    setIsNoteRevealed(false)
    setErrorMessage('')
    setShakeCount(0)
  }

  return (
    <main className="screen quiz-screen">
      <section
        key={`${currentQuestion.id}-${shakeCount}`}
        className={`glass-card quiz-card ${errorMessage ? 'shake' : ''}`}
        aria-labelledby="question-title"
      >
        <header className="quiz-header">
          <div>
            <span className="quiz-kicker">Thử thách của trái tim</span>
            <strong>
              Câu hỏi {currentIndex + 1} <span>/ {quiz.length}</span>
            </strong>
          </div>
          <div className="quiz-status">
            <div
              className="lives"
              role="img"
              aria-label={`Còn ${lives} trên ${MAX_LIVES} lượt trả lời sai`}
            >
              {Array.from({ length: MAX_LIVES }, (_, index) => {
                const isLost = index >= lives
                const isBreaking = breakingHeart === index

                return (
                  <span
                    className={`life-heart ${isLost ? 'is-lost' : ''} ${
                      isBreaking ? 'is-breaking' : ''
                    }`}
                    key={index}
                    aria-hidden="true"
                  >
                    {isLost ? '♥' : '❤️'}
                  </span>
                )
              })}
            </div>
            <span className="progress-percent">{Math.round(progress)}%</span>
          </div>
        </header>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={quiz.length}
          aria-valuenow={currentIndex + 1}
        >
          <span style={{ width: `${progress}%` }} />
        </div>

        <div className="question-count">Câu hỏi từ vũ trụ số {currentIndex + 1}</div>
        <h2 id="question-title">{currentQuestion.question}</h2>

        {currentQuestion.type === 'choice' ? (
          <div className="answer-grid">
            {currentQuestion.options.map((option, optionIndex) => {
              const isWrongSelection =
                selectedOption === optionIndex && optionIndex !== currentQuestion.correctAnswer
              const isRightSelection =
                selectedOption === optionIndex && optionIndex === currentQuestion.correctAnswer

              return (
                <button
                  type="button"
                  className={`answer-option ${isWrongSelection ? 'is-wrong' : ''} ${
                    isRightSelection ? 'is-right' : ''
                  }`}
                  key={option}
                  onClick={() => handleAnswer(optionIndex)}
                  disabled={isCorrect || selectedOption !== null}
                >
                  <span className="option-letter">{String.fromCharCode(65 + optionIndex)}</span>
                  <span>{option}</span>
                </button>
              )
            })}
          </div>
        ) : (
          <form
            key={currentQuestion.id}
            className="text-answer-form"
            onSubmit={handleTextSubmit}
          >
            <label htmlFor={`text-answer-${currentQuestion.id}`}>Câu trả lời của em</label>
            <div className="text-answer-row">
              <input
                id={`text-answer-${currentQuestion.id}`}
                type="text"
                value={textAnswer}
                onChange={(event) => {
                  setTextAnswer(event.target.value)
                  if (errorMessage) setErrorMessage('')
                }}
                placeholder="Nhập câu trả lời..."
                autoComplete="off"
                disabled={isCorrect || isAnswerPending}
                autoFocus
              />
              <button
                type="submit"
                className="primary-button text-answer-button"
                disabled={isCorrect || isAnswerPending}
              >
                <span>{isAnswerPending ? 'Đang kiểm tra...' : 'Xác nhận'}</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </form>
        )}

        <div className="feedback-slot" aria-live="polite">
          {errorMessage && <p className="error-message">♡ {errorMessage}</p>}
        </div>
      </section>

      {isCorrect && (
        <div className="modal-backdrop" role="presentation">
          <section
            className="success-modal glass-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="success-title"
          >
            <div className="success-icon" aria-hidden="true">
              <span>♥</span>
            </div>
            <span className="modal-kicker">{isLastQuestion ? 'Hoàn thành rồi!' : 'Chính xác!'}</span>
            {isLastQuestion && <h2 id="success-title">Em đã mở được khóa trái tim</h2>}
            <p
              id={isLastQuestion ? undefined : 'success-title'}
              className="success-note"
              aria-label={currentQuestion.sweetNote}
            >
              {Array.from(currentQuestion.sweetNote).map((character, index) => (
                <span
                  key={`${character}-${index}`}
                  aria-hidden="true"
                  style={{ animationDelay: `${index * NOTE_CHARACTER_DELAY}ms` }}
                >
                  {character}
                </span>
              ))}
            </p>
            {isNoteRevealed && (
              <button
                type="button"
                className="primary-button modal-button note-action"
                onClick={handleNext}
                autoFocus
              >
                <span>{isLastQuestion ? 'Mở bức thư' : 'Câu tiếp theo'}</span>
                <span aria-hidden="true">{isLastQuestion ? '💌' : '→'}</span>
              </button>
            )}
          </section>
        </div>
      )}

      {isGameOver && (
        <div className="modal-backdrop game-over-backdrop" role="presentation">
          <section
            className="game-over-modal glass-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="game-over-title"
            aria-describedby="game-over-message"
          >
            <div className="broken-heart-icon" aria-hidden="true">
              💔
            </div>
            <span className="modal-kicker">Ôi, hết tim rồi!</span>
            <h2 id="game-over-title">Mình thử lại nhé?</h2>
            <p id="game-over-message">
              Hết lượt thử mất rồi! Bồ không nhớ rõ kỷ niệm của chúng mình sao? Thử
              lại từ đầu nhé!
            </p>
            <button
              type="button"
              className="primary-button modal-button"
              onClick={restartQuiz}
              autoFocus
            >
              <span>Chơi lại từ đầu</span>
              <span aria-hidden="true">↻</span>
            </button>
          </section>
        </div>
      )}
    </main>
  )
}
