import { useEffect, useState, type CSSProperties } from 'react'
import { useInView } from '../hooks/useInView'

type HeartDrop = {
  id: number
  left: number
  delay: number
  duration: number
  size: number
  drift: number
}

function RevealBlock({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  const { ref, isVisible } = useInView<HTMLDivElement>()

  return (
    <div ref={ref} className={`scroll-reveal ${isVisible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  )
}

const memories = [
  { src: '/images/memory-1.svg', caption: 'Ngày mình bắt đầu ✦', rotate: '-rotate-3' },
  { src: '/images/memory-2.svg', caption: 'Một ngày thật dịu dàng', rotate: 'rotate-2' },
  { src: '/images/memory-3.svg', caption: 'Cùng nhau, thật lâu nhé!', rotate: '-rotate-2' },
]

export function FinalScreen() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false)
  const [heartDrops, setHeartDrops] = useState<HeartDrop[]>([])
  const [showHugMessage, setShowHugMessage] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsEnvelopeOpen(true), 550)
    return () => window.clearTimeout(timer)
  }, [])

  const sendHug = () => {
    const drops = Array.from({ length: 85 }, (_, index) => ({
      id: Date.now() + index,
      left: Math.random() * 100,
      delay: Math.random() * 1.8,
      duration: 3.2 + Math.random() * 2.8,
      size: 12 + Math.random() * 25,
      drift: -70 + Math.random() * 140,
    }))

    setHeartDrops(drops)
    setShowHugMessage(true)
    window.setTimeout(() => setHeartDrops([]), 6500)
    window.setTimeout(() => setShowHugMessage(false), 4200)
  }

  return (
    <main className={`final-screen ${isEnvelopeOpen ? 'letter-open' : ''}`}>
      <div className="envelope-transition" aria-hidden="true">
        <div className="envelope">
          <div className="envelope-back" />
          <div className="envelope-letter">Gửi em</div>
          <div className="envelope-front" />
          <div className="envelope-flap" />
          <span className="wax-seal">♥</span>
        </div>
      </div>

      <article className="love-letter" aria-label="Bức thư tình">
        <RevealBlock className="letter-heading">
          <span className="letter-date">Một ngày thật đẹp, giữa vũ trụ của chúng ta</span>
          <div className="letter-heart">♥</div>
          <h1>Gửi người anh thương,</h1>
        </RevealBlock>

        <RevealBlock>
          <p>
            Có lẽ em đang mỉm cười khi đọc đến đây. Anh đã giấu một bức thư nhỏ sau
            những câu hỏi, chỉ để nhắc em rằng: giữa một vũ trụ rộng lớn đến thế,
            gặp được em là điều may mắn nhất đã đến với anh.
          </p>
        </RevealBlock>

        <RevealBlock>
          <p>
            Cảm ơn em vì đã bước vào cuộc đời anh thật dịu dàng. Cảm ơn những lần em
            lắng nghe, những nụ cười em trao, và cả những ngày không hoàn hảo mà mình
            vẫn chọn ở lại bên nhau. Em khiến những điều bình thường nhất cũng trở
            thành kỷ niệm đáng nhớ.
          </p>
        </RevealBlock>

        <RevealBlock className="quote-block">
          <span>“</span>
          <p>
            Anh không hứa mỗi ngày đều là ngày nắng, nhưng anh hứa sẽ cùng em đi qua
            cả những ngày trời mưa.
          </p>
        </RevealBlock>

        <RevealBlock>
          <p>
            Sau này, mình hãy cùng đi thêm nhiều nơi, ăn thêm nhiều món ngon và kể
            nhau nghe thật nhiều câu chuyện nhé. Anh mong mỗi chương tiếp theo đều có
            hai đứa — vẫn nắm tay, vẫn trêu nhau, và vẫn thương nhau như những ngày
            đầu tiên.
          </p>
        </RevealBlock>

        <RevealBlock className="memory-section">
          <div className="section-ornament">
            <span />
            <b>Những mảnh ký ức của chúng mình</b>
            <span />
          </div>
          <div className="polaroid-grid">
            {memories.map((memory) => (
              <figure className={`polaroid ${memory.rotate}`} key={memory.src}>
                <img src={memory.src} alt={memory.caption} />
                <figcaption>{memory.caption}</figcaption>
              </figure>
            ))}
          </div>
        </RevealBlock>

        <RevealBlock>
          <p>
            Nếu có lúc em quên mất mình đáng yêu đến nhường nào, hãy quay lại đọc bức
            thư này. Ở đây luôn có một người thấy em đặc biệt, trân trọng em và yêu
            tất cả những điều làm nên em.
          </p>
        </RevealBlock>

        <RevealBlock className="letter-signature">
          <p>Thương em, nhiều hơn cả những vì sao.</p>
          <strong>Người luôn yêu em ♡</strong>
        </RevealBlock>

        <RevealBlock className="hug-section">
          <button type="button" className="hug-button" onClick={sendHug}>
            <span aria-hidden="true">♡</span>
            Gửi một cái ôm
            <span aria-hidden="true">♡</span>
          </button>
          <small>Nhấn vào đây khi em cần một chút yêu thương</small>
        </RevealBlock>
      </article>

      {showHugMessage && (
        <div className="hug-toast" role="status">
          Một cái ôm thật chặt đang bay đến chỗ em! 💗
        </div>
      )}

      <div className="heart-rain" aria-hidden="true">
        {heartDrops.map((heart) => (
          <span
            key={heart.id}
            style={
              {
                '--left': `${heart.left}%`,
                '--delay': `${heart.delay}s`,
                '--duration': `${heart.duration}s`,
                '--size': `${heart.size}px`,
                '--drift': `${heart.drift}px`,
              } as CSSProperties
            }
          >
            {heart.id % 3 === 0 ? '♡' : '♥'}
          </span>
        ))}
      </div>
    </main>
  )
}
