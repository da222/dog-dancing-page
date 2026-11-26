import { DANCES, SPEEDS } from '../hooks/useAnimation.js'

export default function AnimationControls({
  isPlaying,
  toggle,
  danceIndex,
  setDanceIndex,
  speedIndex,
  setSpeedIndex,
  giveTreat,
}) {
  return (
    <section className="controls" aria-label="애니메이션 제어">
      <div className="controls-row">
        <button
          type="button"
          className={`btn btn-primary ${isPlaying ? 'is-on' : ''}`}
          onClick={toggle}
          aria-pressed={isPlaying}
        >
          <span aria-hidden="true">{isPlaying ? '⏸' : '▶'}</span>
          {isPlaying ? '멈추기' : '춤추기'}
        </button>
        <button type="button" className="btn btn-treat" onClick={giveTreat}>
          <span aria-hidden="true">🦴</span>간식 주기
        </button>
      </div>

      <fieldset className="control-group">
        <legend>춤 종류</legend>
        <div className="chip-list">
          {DANCES.map((d, i) => (
            <button
              key={d.id}
              type="button"
              className={`chip ${i === danceIndex ? 'is-active' : ''}`}
              onClick={() => setDanceIndex(i)}
              aria-pressed={i === danceIndex}
            >
              <span aria-hidden="true">{d.emoji}</span> {d.label}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="control-group">
        <legend>속도</legend>
        <div className="chip-list">
          {SPEEDS.map((s, i) => (
            <button
              key={s.value}
              type="button"
              className={`chip ${i === speedIndex ? 'is-active' : ''}`}
              onClick={() => setSpeedIndex(i)}
              aria-pressed={i === speedIndex}
            >
              {s.label}
            </button>
          ))}
        </div>
      </fieldset>
    </section>
  )
}
