import DogImage from '../assets/images/DogImage.jsx'

export default function DancingDog({ isPlaying, dance, speed, treats, onToggle }) {
  return (
    <div className="stage">
      <div className="spotlight" aria-hidden="true" />
      <button
        type="button"
        className={`dog-button dance-${dance.id} ${isPlaying ? 'is-playing' : 'is-paused'}`}
        style={{ '--speed': speed.value }}
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? '강아지 춤 멈추기' : '강아지 춤추게 하기'}
      >
        <span className="dog-mover">
          <DogImage className="dog-svg" />
        </span>
        <span className="dog-shadow" aria-hidden="true" />
      </button>

      {isPlaying && (
        <div className="notes" aria-hidden="true">
          <span>♪</span>
          <span>♫</span>
          <span>♪</span>
        </div>
      )}

      <p className="stage-caption" aria-live="polite">
        {isPlaying ? `${dance.emoji} ${dance.label} 춤추는 중!` : '😴 쉬는 중… 강아지를 눌러 보세요'}
        {treats > 0 && <span className="treat-count"> · 🦴 × {treats}</span>}
      </p>
    </div>
  )
}
