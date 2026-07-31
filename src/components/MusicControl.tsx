type MusicControlProps = {
  isPlaying: boolean
  hasError: boolean
  onToggle: () => void
}

export function MusicControl({ isPlaying, hasError, onToggle }: MusicControlProps) {
  const label = hasError
    ? 'Chưa tìm thấy file nhạc'
    : isPlaying
      ? 'Tắt nhạc nền'
      : 'Bật nhạc nền'

  return (
    <button
      type="button"
      className={`music-control ${isPlaying ? 'is-playing' : ''}`}
      onClick={onToggle}
      aria-label={label}
      title={label}
    >
      <span aria-hidden="true">{hasError ? '♪' : isPlaying ? '♫' : '♩'}</span>
      <span className="music-label">{hasError ? 'Thêm nhạc' : isPlaying ? 'Đang phát' : 'Bật nhạc'}</span>
      {isPlaying && !hasError && (
        <span className="sound-bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      )}
    </button>
  )
}
