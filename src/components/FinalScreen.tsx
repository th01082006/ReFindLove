import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useInView } from '../hooks/useInView'

type HeartDrop = {
  id: number
  left: number
  delay: number
  duration: number
  size: number
  drift: number
}

type FloatingImage = {
  id: string
  src: string
  left: number
  size: number
  rotation: number
  delay: number
  duration: number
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

const imagePath = (filename: string) => `${import.meta.env.BASE_URL}images/${filename}`

const memories = [
  { src: imagePath('bencanhnhau.jpg'), caption: 'Ngày mình bắt đầu ✦', rotate: '-rotate-3' },
  { src: imagePath('bencanhthatlau.jpg'), caption: 'Một ngày thật dịu dàng', rotate: 'rotate-2' },
  { src: imagePath('landaugapmat.jpg'), caption: 'Cùng nhau, thật lâu nhé!', rotate: '-rotate-2' },
]

const floatingImageSources = [
  ...Array.from({ length: 15 }, (_, index) => imagePath(`anh${index + 1}.jpg`)),
  imagePath('bencanhnhau.jpg'),
  imagePath('bencanhthatlau.jpg'),
  imagePath('landaugapmat.jpg'),
]

export function FinalScreen() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false)
  const [heartDrops, setHeartDrops] = useState<HeartDrop[]>([])
  const [floatingImages, setFloatingImages] = useState<FloatingImage[]>([])
  const [showHugMessage, setShowHugMessage] = useState(false)
  const hugTimersRef = useRef<number[]>([])

  useEffect(() => {
    const timer = window.setTimeout(() => setIsEnvelopeOpen(true), 550)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    floatingImageSources.forEach((src) => {
      const image = new Image()
      image.src = src
    })
  }, [])

  useEffect(
    () => () => {
      hugTimersRef.current.forEach((timer) => window.clearTimeout(timer))
    },
    [],
  )

  const sendHug = () => {
    hugTimersRef.current.forEach((timer) => window.clearTimeout(timer))
    hugTimersRef.current = []

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const runId = Date.now()
    const drops = prefersReducedMotion
      ? []
      : Array.from({ length: 85 }, (_, index) => ({
          id: runId + index,
          left: Math.random() * 100,
          delay: Math.random() * 1.8,
          duration: 3.2 + Math.random() * 2.8,
          size: 12 + Math.random() * 25,
          drift: -70 + Math.random() * 140,
        }))
    const images = prefersReducedMotion
      ? []
      : floatingImageSources.map((src, index) => ({
          id: `${runId}-${index}`,
          src,
          left: 5 + Math.random() * 90,
          size: 80 + Math.random() * 70,
          rotation: -20 + Math.random() * 40,
          delay: index * 0.22 + Math.random() * 0.3,
          duration: 4 + Math.random() * 3,
        }))
    const imageEffectDuration = images.reduce(
      (longest, image) => Math.max(longest, image.delay + image.duration),
      0,
    )

    setHeartDrops(drops)
    setFloatingImages(images)
    setShowHugMessage(true)
    hugTimersRef.current = [
      window.setTimeout(() => setHeartDrops([]), 6500),
      window.setTimeout(() => setFloatingImages([]), imageEffectDuration * 1000 + 250),
      window.setTimeout(() => setShowHugMessage(false), 4200),
    ]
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
            gặp được em là điều may mắn nhất đã đến với anh. Vũ trụ gửi gắm em đến bên anh, 
            cho anh được hiểu em, yêu em và thương em. Với anh, em là phép màu, là ánh sáng mà anh không bao giờ muốn đánh mất.

          </p>
        </RevealBlock>

        <RevealBlock>
          <p>
            Cảm ơn em vì đã bước vào cuộc đời anh thật dịu dàng. Cảm ơn những lần em
            lắng nghe, những nụ cười em trao, và cả những ngày không hoàn hảo mà mình
            vẫn chọn ở lại bên nhau. Em khiến những điều bình thường nhất cũng trở
            thành kỷ niệm đáng nhớ. Mỗi lần anh sai, em vẫn kiên nhẫn ở lại, mỗi lần anh buồn, 
            em là người đầu tiên xuất hiện an ủi và vỗ về anh. Mỗi lần anh mệt mỏi, em là nơi anh tìm về để nghỉ ngơi. 
            Em là người mà anh yêu nhất, là người mà anh muốn cùng nhau đi qua mọi khoảnh khắc của cuộc đời khắc nghiệt này.
            Em là tất cả những gì anh cần, và còn hơn thế nữa.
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
            đầu tiên.Em là lý do khiến anh muốn thay đổi, là động lực để anh trở thành một người tốt hơn.
            Để có thể lo cho em và xây dựng một tương lai hạnh phúc cho cả hai. 
            Anh muốn cùng em tạo ra thật nhiều kỷ niệm đẹp, để khi nhìn lại, chúng ta sẽ mỉm cười và tự hào về những gì đã trải qua cùng nhau.
          </p>
        </RevealBlock>

        <RevealBlock className="memory-section">
          <div className="section-ornament">
            <span />
            <b>Những mảnh ký ức của đôi ta</b>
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
            tất cả những điều làm nên em. Nếu em buồn, hãy nhớ rằng anh luôn ở đây, sẵn sàng lắng nghe và ôm em thật chặt.
            Đừng giấu đi cảm xúc của mình nhé, hãy chia sẻ với anh nha. Anh sẽ luôn đợi và sẵn sàng lắng nghe em!
           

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
          Trần Quang Huy đã xuất hiện và ôm em thật chặt ! 💗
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

      <div className="floating-memories" aria-hidden="true">
        {floatingImages.map((image) => (
          <img
            className="floating-memory"
            key={image.id}
            src={image.src}
            alt=""
            style={
              {
                '--left': `${image.left}%`,
                '--size': `${image.size}px`,
                '--rotation': `${image.rotation}deg`,
                '--delay': `${image.delay}s`,
                '--duration': `${image.duration}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </main>
  )
}
